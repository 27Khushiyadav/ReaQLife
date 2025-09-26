document.addEventListener('DOMContentLoaded', function() {
    var showRegister = document.getElementById('showRegister');
    if (showRegister) {
        showRegister.addEventListener('click', function(e) {
            e.preventDefault();
            var registerTab = document.getElementById('register-tab');
            var registerPane = document.getElementById('register');
            var loginPane = document.getElementById('login');
            if (registerTab) {
                registerTab.click();
            } else {
                // fallback for Bootstrap 5 tab switching
                var tab = new bootstrap.Tab(registerPane);
                tab.show();
            }
        });
    }
});
