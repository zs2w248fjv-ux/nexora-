
// ===================================
// NEXORA - CARTEIRA COMPARTILHADA
// ===================================

const NEXORA_STORAGE_KEY = "nexora_balance";

window.NexoraWallet = {

    getBalance: function() {
        let balance = localStorage.getItem(NEXORA_STORAGE_KEY);

        if (balance === null) {
            balance = 10000;
            localStorage.setItem(NEXORA_STORAGE_KEY, balance);
        }

        return Number(balance);
    },

    setBalance: function(value) {
        localStorage.setItem(NEXORA_STORAGE_KEY, value);
        this.updateDisplay();
    },

    updateDisplay: function() {
        const balanceElement = document.querySelector(".wallet .balance");

        if (balanceElement) {
            balanceElement.textContent =
                this.getBalance().toLocaleString("pt-BR") + " créditos";
        }
    }
};

document.addEventListener("DOMContentLoaded", function() {
    window.NexoraWallet.updateDisplay();

    console.log("NEXORA: carteira compartilhada carregada!");
});

// ===================================
// NEXORA - CARTEIRA COMPARTILHADA
// ===================================

const NEXORA_STORAGE_KEY = "nexora_balance";

window.NexoraWallet = {

    getBalance: function() {
        let balance = localStorage.getItem(NEXORA_STORAGE_KEY);

        if (balance === null) {
            balance = 10000;
            localStorage.setItem(NEXORA_STORAGE_KEY, balance);
        }

        return Number(balance);
    },

    setBalance: function(value) {
        localStorage.setItem(NEXORA_STORAGE_KEY, value);
        this.updateDisplay();
    },

    updateDisplay: function() {
        const balanceElement = document.querySelector(".wallet .balance");

        if (balanceElement) {
            balanceElement.textContent =
                this.getBalance().toLocaleString("pt-BR") + " créditos";
        }
    }
};

document.addEventListener("DOMContentLoaded", function() {
    window.NexoraWallet.updateDisplay();

    console.log("NEXORA: carteira compartilhada carregada!");
});
