
(function () {

    const token = sessionStorage.getItem("access_token");

    if (!token || !token.trim()) {

        window.location.replace("/admin/enter.html");
        return;

    }

    document.documentElement.classList.add("authenticated");

})();
