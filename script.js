const plans = document.querySelectorAll(".plan");

function openPlan(selectedPlan) {
  plans.forEach((plan) => {
    const details = plan.querySelector(".details");
    const radio = plan.querySelector('input[type="radio"]');

    if (!details || !radio) return;

    if (plan === selectedPlan) {
      plan.classList.add("open", "active");
      // set height for smooth expand
      details.style.maxHeight = details.scrollHeight + "px";
      radio.checked = true;
    } else {
      plan.classList.remove("open", "active");
      details.style.maxHeight = null;
      radio.checked = false;
    }
  });
}

// Initialize listeners
plans.forEach((plan) => {
  const header = plan.querySelector(".plan-head");
  const radio = plan.querySelector('input[type="radio"]');
  const details = plan.querySelector(".details");

  if (details) details.style.transition = "max-height 0.3s ease";

  // Clicking the header opens this plan
  if (header) header.addEventListener("click", () => openPlan(plan));

  // Selecting the radio also opens it
  if (radio) radio.addEventListener("change", () => openPlan(plan));

  // Prevent clicks on selects from toggling anything
  plan.querySelectorAll("select").forEach((sel) => {
    sel.addEventListener("click", (e) => e.stopPropagation());
  });
});

// On load, open whichever radio is pre-checked; otherwise keep first open
window.addEventListener("load", () => {
  const checked = document.querySelector('.plan input[type="radio"]:checked');
  if (checked) {
    openPlan(checked.closest(".plan"));
  } else if (plans[0]) {
    // ensure collapsed state MAX HEIGHT is correct for first render
    const open = document.querySelector(".plan.open");
    if (open)
      open.querySelector(".details").style.maxHeight =
        open.querySelector(".details").scrollHeight + "px";
  }
});

const resizeObserver = new ResizeObserver(() => {
  const open = document.querySelector(".plan.open .details");
  if (open) open.style.maxHeight = open.scrollHeight + "px";
});
document.querySelectorAll(".details").forEach((d) => resizeObserver.observe(d));
