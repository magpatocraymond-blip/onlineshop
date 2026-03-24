let profilePic = document.getElementById('profile-pic');
  let inputFile = document.getElementById('input-file');

  inputFile.onchange = function(){
    profilePic.src = URL.createObjectURL(inputFile.files[0])
  }

    var MenuItems = document.getElementById("MenuItems");
    MenuItems.style.maxHeight = "0px";
    
    function menutoggle() {
        if (MenuItems.style.maxHeight == "0px") {
            MenuItems.style.maxHeight = "200px";
        } else {
            MenuItems.style.maxHeight = "0px";
        }
    }
