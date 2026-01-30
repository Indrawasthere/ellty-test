const allPagesCheckbox = document.getElementById("all-pages");
const pageCheckboxes = document.querySelectorAll(".page-checkbox");
const doneButton = document.getElementById("done-btn");


function updateAllPagesState() {
  const checkedCount = [...pageCheckboxes].filter(cb => cb.checked).length;

  if (checkedCount === pageCheckboxes.length) {
    
    allPagesCheckbox.checked = true;
    allPagesCheckbox.indeterminate = false;
  } else if (checkedCount === 0) {
    
    allPagesCheckbox.checked = false;
    allPagesCheckbox.indeterminate = false;
  } else {
    
    allPagesCheckbox.checked = false;
    allPagesCheckbox.indeterminate = true;
  }

  doneButton.disabled = checkedCount === 0;
}


allPagesCheckbox.addEventListener("change", () => {
  const isChecked = allPagesCheckbox.checked;
  pageCheckboxes.forEach(cb => {
    cb.checked = isChecked;
  });
  updateAllPagesState();
});


pageCheckboxes.forEach(checkbox => {
  checkbox.addEventListener("change", () => {
    updateAllPagesState();
  });
});


updateAllPagesState();