window.addEventListener('load', () => {
    const popup = document.getElementById('intro-popup');
    const cards = document.querySelectorAll('.paper-card');
    // Grab the audio element from your HTML
    const bgMusic = document.getElementById('confession-music');

    /* 1. INITIAL POPUP SEQUENCE
       This controls the "Hi Menggay" message at the very start.
    */
    setTimeout(() => {
        popup.style.opacity = 1; // Fades the popup in
        setTimeout(() => {
            popup.style.opacity = 0; // Fades the popup out after 3 seconds
            setTimeout(() => {
                popup.style.display = 'none'; // Removes it from layout
                showCard(0); // Starts the letter sequence with the first card (index 0)
            }, 1000);
        }, 3000);
    }, 500);

    /* 2. CARD NAVIGATION FUNCTION
       This handles showing a card and setting up its Next/Back buttons.
    */
    function showCard(index) {
        // Safety checks: don't go below 0 or above the card list
        if (index < 0) return;
        if (index >= cards.length) {
            runFinalSequence(); // End of the letter reached
            return;
        }

        const card = cards[index];
        card.style.display = 'flex'; // Switch from 'none' to 'flex' so it exists
        
        // Short delay ensures the CSS transition triggers properly
        setTimeout(() => {
            card.classList.remove('hide');
            card.classList.add('show');
        }, 50);

        // NEXT Button Logic
        const nextBtn = card.querySelector('.next-btn');
        if (nextBtn) {
            nextBtn.onclick = () => {
                // MISSION: Start Music on the very first click of the first card
                if (index === 0 && bgMusic) {
                    bgMusic.play().catch(err => console.log("Music blocked by browser:", err));
                }

                nextBtn.onclick = null; // Prevent clicking twice while it's fading
                card.classList.replace('show', 'hide');
                setTimeout(() => {
                    card.style.display = 'none';
                    showCard(index + 1); // Move forward to the next index
                }, 850);
            };
        }

        // BACK Button Logic
        const backBtn = card.querySelector('.back-btn');
        if (backBtn) {
            backBtn.onclick = () => {
                backBtn.onclick = null; // Prevent clicking twice while it's fading
                card.classList.replace('show', 'hide');
                setTimeout(() => {
                    card.style.display = 'none';
                    showCard(index - 1); // Move backward to the previous index
                }, 850);
            };
        }
    }

    /* 3. FINAL MESSAGE SEQUENCE
       Updated with Sharmaine H. Liwanag and the HAHAHA bit.
    */
    function runFinalSequence() {
        const messages = [
            "so yeah...", 
            "hiya nako neto",
            "i hope you appreciated it", 
            "lahat yan totoo at seryoso",
            "gusto kita Sharmaine H. Liwanag",
            "yan specific na yan ha? HAHAHA", 
            "thank you for reading my letter for you:)"
        ];
        
        const container = document.createElement('div');
        container.className = 'final-sequence';
        document.body.appendChild(container);

        messages.forEach((msg, i) => {
            // Displays each message after a specific amount of time
            setTimeout(() => {
                container.innerHTML = `<p class="final-text">${msg}</p>`;
                const text = container.querySelector('.final-text');
                
                // Trigger Fade In
                setTimeout(() => text.style.opacity = 1, 50);

                // If it's NOT the last message, fade it back out after 2.5 seconds
                if (i < messages.length - 1) {
                    setTimeout(() => text.style.opacity = 0, 2500);
                }
            }, i * 3500); // 3.5 seconds gap per message line
        });
    }
});