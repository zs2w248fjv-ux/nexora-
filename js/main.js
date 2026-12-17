
// ===================================
// NEXORA - CARTEIRA COMPARTILHADA
// ===================================

(function () {

    const STORAGE_KEY = "nexora_balance";

    function atualizarSaldo() {
        const saldo = Number(
            localStorage.getItem(STORAGE_KEY) || 10000
        );

        const elemento = document.querySelector(".wallet .balance");

        if (elemento) {
            elemento.textContent =
                saldo.toLocaleString("pt-BR") + " créditos";
        }
    }

    window.NexoraWallet = {
        getBalance: function () {
            return Number(
                localStorage.getItem(STORAGE_KEY) || 10000
            );
        },

        setBalance: function (valor) {
            localStorage.setItem(STORAGE_KEY, String(valor));
            atualizarSaldo();
        },

        updateDisplay: atualizarSaldo
    };

    document.addEventListener("DOMContentLoaded", atualizarSaldo);

    window.addEventListener("pageshow", atualizarSaldo);

    window.addEventListener("storage", atualizarSaldo);

    atualizarSaldo();

    console.log("NEXORA: carteira carregada!");

})();
