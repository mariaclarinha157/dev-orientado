class Voo {
    constructor(codigo, origem, destino, altitude) {
        this.codigo = codigo;
        this.origem = origem;
        this.destino = destino;
        this.altitude = altitude;
        this.status = "No Pátio"; // Status inicial padrão
        this.velocidadeHorizontal = 0; // Para controlar o avanço
        this.altitudeMaxima = 15000; // Limite de altitude
        this.altitudeMinima = 0; // Não pode ser negativa
        this.elementoAviao = document.getElementById('aviao-visual'); // Referência ao avião
    }

    // Método para atualizar o que o usuário vê na tela
    renderizar() {
        const display = document.getElementById('display');
        display.innerHTML = `
            <p><strong>Voo:</strong> ${this.codigo}</p>
            <p><strong>Rota:</strong> ${this.origem} ➔ ${this.destino}</p>
            <p><strong>Altitude:</strong> ${this.altitude}m</p>
            <p><strong>Status:</strong> ${this.status}</p>
        `;
        this.atualizarPosicaoVisual(); // Chama para refletir o estado visual
    }

    atualizarPosicaoVisual() {
        // Base de transformações para o avião
        let translateY = 0;
        let translateX = 0;
        let rotate = 0;
        let scale = 1;

        if (this.status === "No Pátio") {
            this.elementoAviao.className = 'no-patio';
            translateX = 0;
            translateY = 0;
        } else if (this.status === "Em Voo") {
            this.elementoAviao.className = 'em-voo';
            // Calcular o translateY com base na altitude
            // Invertemos o sinal pois Y negativo sobe na tela
            // Ajuste o divisor para controlar a sensibilidade da subida
            translateY = -(this.altitude / 100) - 50; // -50 para uma base de altura inicial
            
            // Mantemos o avião indo para a frente (X)
            translateX = 200 + (this.altitude / 500); // Avança mais um pouco com a altitude
            rotate = -15; // Inclinado
            scale = 1.2; // Aumenta um pouco em voo
        } else if (this.status === "Aterrissado") {
            this.elementoAviao.className = 'aterrissado';
            translateX = 450; // Pousa lá na frente na pista
            translateY = 0; // No chão
            rotate = 0;
            scale = 1;
        }
        
        this.elementoAviao.style.transform = 
            `translateX(${translateX}px) translateY(${translateY}px) rotate(${rotate}deg) scale(${scale})`;
    }

    decolar() {
        if (this.status === "No Pátio" || this.status === "Aterrissado") { // Só decola do pátio ou já pousado
            this.status = "Em Voo";
            this.altitude = 1000; // Altitude inicial de decolagem
            this.renderizar(); // Atualiza painel e visual
        } else {
            alert("O avião já está em voo!");
        }
    }

    pousar() {
        if (this.status === "Em Voo") {
            this.status = "Aterrissado";
            this.altitude = 0; // Volta para o chão
            this.renderizar(); // Atualiza painel e visual
        } else {
            alert("O avião precisa estar em voo para pousar!");
        }
    }

    atualizarAltitude(valor) {
        if (this.status === "Em Voo") {
            let novaAltitude = this.altitude + valor;

            if (novaAltitude > this.altitudeMaxima) {
                this.altitude = this.altitudeMaxima;
                alert(`Altitude máxima de ${this.altitudeMaxima}m atingida!`);
            } else if (novaAltitude < this.altitudeMinima) {
                this.altitude = this.altitudeMinima;
                alert(`Altitude mínima de ${this.altitudeMinima}m atingida!`);
            } else {
                this.altitude = novaAltitude;
            }
            this.renderizar(); // Atualiza painel e visual
        } else {
            alert("O avião precisa estar em voo para mudar de altitude!");
        }
    }

    resetarParaPatio() {
        this.status = "No Pátio";
        this.altitude = 0;
        this.renderizar();
    }
}

// 3. Instanciando (Criando) o objeto real
const meuVoo = new Voo("AD4002", "São Paulo (GRU)", "Lisboa (LIS)", 0);

// Chamada inicial para mostrar os dados assim que a página carrega
meuVoo.renderizar();