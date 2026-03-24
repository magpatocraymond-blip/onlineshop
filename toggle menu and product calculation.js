
    var MenuItems = document.getElementById("MenuItems");
    MenuItems.style.maxHeight = "0px";
    
    function menutoggle() {
        if (MenuItems.style.maxHeight == "0px") {
            MenuItems.style.maxHeight = "200px";
        } else {
            MenuItems.style.maxHeight = "0px";
        }
    }
    function calculateResult() {
        const selectedSize = document.getElementById('sizeSelect').value;
        const quantity = parseInt(document.getElementById('quantity').value) || 1;
        const price = 80.00;
        const resultParagraph = document.getElementById('result');
        
        if (selectedSize === "100") {
            const total = price * 3;
            resultParagraph.style.display = "block";
            resultParagraph.innerHTML = 
                `<strong>100 ml Selected!</strong><br>
                 Price ($${price}) × 3 = <strong>$${total.toFixed(2)}</strong><br>
                 Quantity: ${quantity}`;
        } else if (selectedSize === "50") {
            resultParagraph.style.display = "block";
            resultParagraph.innerHTML = 
                `<strong>50 ml Selected!</strong><br>
                 Price: $${price.toFixed(2)} × ${quantity} = $${(price * quantity).toFixed(2)}`;
        } else {
            resultParagraph.style.display = "none";
            resultParagraph.innerHTML = "Select a size to see the calculation result.";
        }
    }
  function showform(formId) {
    document.querySelectorAll(".form-box").forEach(form=> form.classList.remove("active"));
    document.getElementById(formId).classList.add("active");
  }
 
  