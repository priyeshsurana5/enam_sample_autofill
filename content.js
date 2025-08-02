// function clickAddAndFillQtyAndUOM() {
//   const allButtons = Array.from(document.querySelectorAll('a.xzm, span.xzu'));
//   const addBtn = allButtons.find(el => el.textContent.trim().toLowerCase() === 'add');

//   if (addBtn) {
//     addBtn.click();
//     console.log("✅ 'Add' button clicked");

//     setTimeout(() => {
//       // Fill quantity input
//       const qtyInput = document.querySelectorAll('input.x25')[6];
//       if (qtyInput) {
//         qtyInput.value = "100";
//         qtyInput.dispatchEvent(new Event("input", { bubbles: true }));
//         qtyInput.dispatchEvent(new Event("change", { bubbles: true }));
//         console.log("✅ Filled 6th Qty input with 100");
//       } else {
//         console.warn("❌ 6th Qty input not found");
//       }

//       // Update UOM
//       const uomSelects = document.querySelectorAll('select.x2h');
//       if (uomSelects.length > 2) {
//         const uomSelect = uomSelects[2];
//         uomSelect.value = "2"; // "Gram"
//         uomSelect.dispatchEvent(new Event("change", { bubbles: true }));
//         console.log("✅ UOM at index 2 set to 'Gram'");
//       } else {
//         console.warn("⚠️ Less than 3 UOM selects found, cannot update index 2");
//       }

//       // ✅ Now click "Save And Print"
//       setTimeout(() => {
//         const saveBtn = Array.from(document.querySelectorAll('a.xzm, span.xzu')).find(el =>
//           el.textContent.trim().toLowerCase().includes('save and print')
//         );
//         if (saveBtn) {
//           saveBtn.click();
//           console.log("✅ 'Save And Print' button clicked");
//         } else {
//           console.warn("❌ 'Save And Print' button not found");
//         }
//       }, 500); // wait a bit before clicking save

//     }, 700); // wait after Add clicked
//   } else {
//     console.warn("❌ 'Add' button not found");
//   }
// }
function clickAddAndFillQtyAndUOM() {
  // Select all anchor tags with class 'xga' and find the one with 'Add' text
  const allButtons = Array.from(document.querySelectorAll('a.xga'));
  
  // Find the 'Add' button based on the text inside <span.xgi>
  const addBtn = allButtons.find(el => el.querySelector('span.xgi')?.textContent.trim().toLowerCase() === 'add');

  if (addBtn) {
    // Trigger click on the 'Add' button
    addBtn.click();
    console.log("✅ 'Add' button clicked");

    // Wait 700ms before filling the quantity and updating UOM
    setTimeout(() => {
      // Fill quantity input
      const qtyInput = document.querySelectorAll('input.x25')[6];
      if (qtyInput) {
        qtyInput.value = "100";
        qtyInput.dispatchEvent(new Event("input", { bubbles: true }));
        qtyInput.dispatchEvent(new Event("change", { bubbles: true }));
        console.log("✅ Filled 6th Qty input with 100");
      } else {
        console.warn("❌ 6th Qty input not found");
      }

      // Update UOM
      // const uomSelects = document.querySelectorAll('select.x2h');
      // if (uomSelects.length > 0) {
      //   const uomSelect = uomSelects[2];
      //   uomSelect.value = "2"; // "Gram"
      //   uomSelect.dispatchEvent(new Event("change", { bubbles: true }));
      //   console.log("✅ UOM at index 2 set to 'Gram'");
      // } else {
      //   console.warn("⚠️ Less than 3 UOM selects found, cannot update index 2");
      // }
document.querySelectorAll('select.x2h').forEach((uomSelect, index) => {
  try {
    // Set the value to '2' (representing 'Gram')
    uomSelect.value = "2"; 

    // Dispatch change event to simulate user interaction
    uomSelect.dispatchEvent(new Event("change", { bubbles: true }));

    // Log successful update
    console.log(`✅ UOM at index ${index} set to 'Gram'`);
  } catch (e) {
    // If any error occurs, log the warning and skip to the next
    console.warn(`⚠️ Error updating UOM at index ${index}:`, e);
  }
});

      // Now click "Save And Print" after another delay
      setTimeout(() => {
        // Find the 'Save And Print' button
        const saveBtn = Array.from(document.querySelectorAll('a.xga')).find(el =>
          el.querySelector('span.xgi')?.textContent.trim().toLowerCase() === 'save and print'
        );

        if (saveBtn) {
          saveBtn.click(); // Click the 'Save And Print' button
          console.log("✅ 'Save And Print' button clicked");
        } else {
          console.warn("❌ 'Save And Print' button not found");
        }
      }, 500); // Wait a bit before clicking save

    }, 700); // Wait after Add clicked
  } else {
    console.warn("❌ 'Add' button not found");
  }
}

// ⏳ Wait for user to click 'Sample Details'
// document.addEventListener('click', function (e) {
//   const target = e.target.closest('a.xzm, span.xzu');
//   if (target && target.textContent.trim().toLowerCase().includes('sample')) {
//     console.log("✅ 'Sample Details' button clicked by user");
//     setTimeout(() => {
//       clickAddAndFillQtyAndUOM();
//     }, 1500);
//   }
// });

// document.addEventListener('click', function (e) {
//   const target = e.target.closest('a.xzm, span.xzu');
//   if (target && target.textContent.trim().toLowerCase().includes('sample')) {
//     console.log("✅ 'Sample Details' button clicked by user");

//     setTimeout(() => {
//       clickAddAndFillQtyAndUOM();
//     }, 1500);
//   }
// });


document.addEventListener('click', function (e) {
  // Log the target element of the click event
  console.log("Step 1: Event target element:", e.target);

  // Look for the 'Sample Details' button by targeting <a.xga> and checking text in <span.xgi>
  const target = e.target.closest('a.xga');
  console.log("Step 2: Closest <a.xga> element:", target);

  // Check if the clicked element is the button and contains the text 'Sample Details'
  if (target) {
    console.log("Step 3: Found the <a.xga> element. Checking for text content...");
    const textContent = target.querySelector('span.xgi')?.textContent.trim().toLowerCase();
    console.log("Step 3: Text content of <span.xgi>:", textContent);

    // If the text matches 'Sample Details', proceed with the functionality
    if (textContent === 'sample details') {
      console.log("✅ Step 4: 'Sample Details' button clicked by user");

      // After clicking, call your custom function after a 1.5-second delay
      setTimeout(() => {
        console.log("Step 5: Calling clickAddAndFillQtyAndUOM after 1.5 seconds...");
        clickAddAndFillQtyAndUOM();
      }, 1500);
    } else {
      console.log("Step 3: The text content does not match 'Sample Details'.");
    }
  } else {
    console.log("Step 2: No <a.xga> element found.");
  }
});

