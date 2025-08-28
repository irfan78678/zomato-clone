function dinnerout(){
    setTimeout(()=>{
        window.location.href="homee.html";
    },1500)
}

function delivery(){
    setTimeout(()=>{
        window.location.href="delivery.html";
    },1500)
}

function singup(){
        setTimeout(()=>{
        window.location.href="singin.html";
    },1500)
}

function login(){
            setTimeout(()=>{
        window.location.href="login.html";
    },1500)
}




function goToSearch() {
      let query = document.getElementById("searchInput").value.trim();
      if (!query) {
        alert("Please enter a food name!");
        return;
      }
      // Redirect to details.html with query
      window.location.href = `details.html?food=${encodeURIComponent(query)}`;
    }