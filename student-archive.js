"use strict";

window.MDHStudentArchive = (() => {
  let selected = null;
  let writing = false;
  let revision = 0;
  const form = () => $("student-archive-form");
  const canAccess = () => window.MDHAuth?.user && !window.MDHAuth.user.mustChangePassword;
  const feedback = (message, error) => setFeedback("student-archive-feedback", message, error);

  function closeForm() {
    selected = null;
    form().reset();
    $("student-archive-name").textContent = "";
    $("student-archive-form-panel").hidden = true;
  }

  function clear() {
    revision++;
    writing = false;
    closeForm();
    $("student-archive-list").replaceChildren();
    form().querySelector("button[type=submit]").disabled = false;
    feedback("");
  }

  function open(student) {
    if (!canAccess() || writing) return;
    closeForm();
    selected = student.id;
    $("student-archive-name").textContent = `${student.firstName} ${student.lastName}`;
    form().elements.actualDuration.value = student.duration;
    $("student-archive-form-panel").hidden = false;
    feedback("");
    showPage("student-archive");
    form().elements.activities.focus();
  }

  function number(score) {
    return new Intl.NumberFormat(document.documentElement.lang || "en", {maximumFractionDigits:2}).format(score);
  }

  function stars(score) {
    const graphic = make("span", "★★★★★", "archive-stars");
    graphic.setAttribute("aria-hidden", "true");
    graphic.style.setProperty("--rating-fill", `${score * 20}%`);
    const rating = make("span", undefined, "archive-score");
    rating.append(graphic, make("strong", `${number(score)} / 5`));
    return rating;
  }

  function detail(label, value) {
    const line = make("p", undefined, "archive-detail");
    const text = make("span", value);
    text.setAttribute("data-no-translate", "");
    line.append(make("strong", label), " · ", text);
    return line;
  }

  function render(records) {
    const entries = records.map(student => {
      const card = make("article", undefined, "panel archive-card");
      const name = make("h2", `${student.firstName} ${student.lastName}`);
      name.setAttribute("data-no-translate", "");
      const header = make("header", undefined, "archive-card-header");
      header.append(name);
      card.append(header, detail("Specialization", student.specialization),
        detail("Actual internship duration", student.actualDuration));
      const profile = make("details", undefined, "archive-disclosure");
      profile.append(make("summary", "Internship details"),
        detail("Educational institution", student.institution),
        detail("Country of origin", student.country),
        detail("Group", student.group),
        detail("Work performed", student.activities));
      if (student.positionTitle) {
        profile.append(detail("Job Position", `${student.positionTitle} · ${student.partnerName}`),
          detail("Internship dates", `${student.startsOn} – ${student.endsOn}`));
      }
      card.append(profile);
      if (student.average === null) {
        header.append(make("span", "No ratings yet.", "muted"));
      } else {
        const summary = make("span", undefined, "archive-summary");
        summary.append(make("strong", "Average rating"), stars(student.average));
        const details = make("details", undefined, "archive-disclosure");
        details.append(uiMessage(make("summary"), "Staff evaluations: {0}", student.ratingCount));
        const list = make("ul", undefined, "archive-reviews");
        for (const rating of student.ratings) {
          const item = make("li");
          const reviewer = make("span", rating.reviewer);
          reviewer.setAttribute("data-no-translate", "");
          const date = new Date(rating.createdAt.replace(" ", "T") + "Z");
          const timestamp = uiDate(make("time", undefined, "muted"), date, {
            dateStyle: "medium", timeStyle: "short"
          });
          timestamp.dateTime = date.toISOString();
          item.append(reviewer, " · ", stars(rating.score), " · ", timestamp);
          if (rating.review) {
            const review = make("p", rating.review, "archive-review-text");
            review.setAttribute("data-no-translate", "");
            item.append(review);
          }
          list.append(item);
        }
        details.append(list);
        header.append(summary);
        card.append(details);
      }
      const ratingForm = make("form", undefined, "toolbar archive-rating-form");
      const label = make("label", "Rating from 1 to 5");
      const input = document.createElement("input");
      input.name = "score";
      input.inputMode = "decimal";
      input.required = true;
      input.maxLength = 8;
      input.placeholder = "e.g. 4.5";
      label.append(input);
      const reviewLabel = make("label", "Personal review (optional)", "archive-review-label");
      const review = document.createElement("textarea");
      review.name = "review";
      review.rows = 3;
      review.maxLength = 2000;
      reviewLabel.append(review);
      const button = make("button", "Save rating and review", "button primary-button");
      button.type = "submit";
      ratingForm.append(label, reviewLabel, button);
      ratingForm.addEventListener("submit", event => {
        event.preventDefault();
        write(`students/${student.id}/ratings`, {score:input.value, review:review.value}, "Rating saved", ratingForm);
      });
      const reviewEditor = make("details", undefined, "archive-disclosure");
      reviewEditor.append(make("summary", "Add rating and review"), ratingForm);
      card.append(reviewEditor);
      return card;
    });
    $("student-archive-list").replaceChildren(...(entries.length ? entries : [make("p", "No archived interns yet.", "muted")]));
  }

  async function load() {
    if (!canAccess()) return;
    const user = window.MDHAuth.user;
    const current = ++revision;
    try {
      const results = await api("GET", "student-archive");
      if (current === revision && user === window.MDHAuth.user) render(results);
    } catch (error) {
      if (current === revision && user === window.MDHAuth.user) feedback(() => translateUiError(error.message), true);
    }
  }

  async function write(route, data, message, source) {
    if (!canAccess() || writing) return;
    const user = window.MDHAuth.user;
    writing = true;
    for (const button of source.querySelectorAll("button")) button.disabled = true;
    try {
      await api("POST", route, data);
      if (user !== window.MDHAuth.user) return;
      if (source === form()) {
        closeForm();
        window.MDHStudents?.load();
      }
      feedback(message);
      await load();
    } catch (error) {
      if (user === window.MDHAuth.user) feedback(() => translateUiError(error.message), true);
    } finally {
      if (user === window.MDHAuth.user) {
        writing = false;
        for (const button of source.querySelectorAll("button")) button.disabled = false;
      }
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    form().addEventListener("submit", event => {
      event.preventDefault();
      if (selected) write(`students/${selected}/archive`, Object.fromEntries(new FormData(form())), "Student archived", form());
    });
    $("student-archive-cancel").addEventListener("click", closeForm);
  });

  return {clear, open, load};
})();
