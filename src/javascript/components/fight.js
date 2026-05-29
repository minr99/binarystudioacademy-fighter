import controls from '../../constants/controls';

const pressedKeys = {};

function updateHealthBar(position, health, maxHealth) {
    const healthBar = document.getElementById(`${position}-fighter-indicator`);

    const healthPercent = (health / maxHealth) * 100;

    healthBar.style.transition = 'width 0.3s ease';

    healthBar.style.width = `${healthPercent}%`;
}

function isCriticalCombinationPressed(eventCode, combination) {
    return combination.includes(eventCode) &&
        combination.every(code => pressedKeys[code]);
}

function addHitEffect(position, type = 'hit') {
    const fighter = document.querySelector(
        position === 'left'
            ? '.arena___left-fighter'
            : '.arena___right-fighter'
    );

    if (!fighter) {
        return;
    }

    if (type === 'block') {
        fighter.style.filter = 'brightness(1.7)';
    } else {
        fighter.style.filter = 'grayscale(1) brightness(1.5)';
    }

    setTimeout(() => {
        fighter.style.filter = 'none';
    }, 150);
}

function showCriticalMessage(text) {
    const message = document.createElement('div');

    message.innerText = text;

    message.style.position = 'absolute';
    message.style.top = '20px';
    message.style.left = '50%';
    message.style.transform = 'translateX(-50%)';

    message.style.padding = '12px 25px';
    message.style.background = '#d62828';
    message.style.color = 'white';
    message.style.fontSize = '24px';
    message.style.fontWeight = 'bold';
    message.style.borderRadius = '10px';
    message.style.zIndex = '1000';

    document.body.append(message);

    setTimeout(() => {
        message.remove();
    }, 1200);
}

export async function fight(firstFighter, secondFighter) {
    return new Promise(resolve => {
        const firstHealth = firstFighter.health;
        const secondHealth = secondFighter.health;

        let firstCriticalReady = true;
        let secondCriticalReady = true;

        function keyDown(event) {
            pressedKeys[event.code] = true;

            const firstBlocking = pressedKeys[controls.PlayerOneBlock];
            const secondBlocking = pressedKeys[controls.PlayerTwoBlock];

            // PLAYER 1 ATTACK
            if (
                event.code === controls.PlayerOneAttack &&
                !firstBlocking
            ) {
                const damage = secondBlocking
                    ? getDamage(firstFighter, secondFighter)
                    : getHitPower(firstFighter);

                secondFighter.health -= damage;
                addHitEffect('right', secondBlocking ? 'block' : 'hit');

                if (secondFighter.health < 0) {
                    secondFighter.health = 0;
                }

                updateHealthBar('right', secondFighter.health, secondHealth);
            }

            // PLAYER 2 ATTACK
            if (
                event.code === controls.PlayerTwoAttack &&
                !secondBlocking
            ) {
                const damage = firstBlocking
                    ? getDamage(secondFighter, firstFighter)
                    : getHitPower(secondFighter);

                firstFighter.health -= damage;
                addHitEffect('left', firstBlocking ? 'block' : 'hit');

                if (firstFighter.health < 0) {
                    firstFighter.health = 0;
                }

                updateHealthBar('left', firstFighter.health, firstHealth);
            }

            // PLAYER 1 CRITICAL HIT
            if (
                firstCriticalReady &&
                isCriticalCombinationPressed(
                    event.code,
                    controls.PlayerOneCriticalHitCombination
                )
            ) {
                secondFighter.health -= firstFighter.attack * 2;
                showCriticalMessage('Critical Strike!');
                addHitEffect('right');

                updateHealthBar('right', secondFighter.health, secondHealth);

                firstCriticalReady = false;

                setTimeout(() => {
                    firstCriticalReady = true;
                }, 10000);
            }

            // PLAYER 2 CRITICAL HIT
            if (
                secondCriticalReady &&
                isCriticalCombinationPressed(
                    event.code,
                    controls.PlayerTwoCriticalHitCombination
                )
            ) {
                firstFighter.health -= secondFighter.attack * 2;
                showCriticalMessage('Critical Strike!');
                addHitEffect('left');

                updateHealthBar('left', firstFighter.health, firstHealth);

                secondCriticalReady = false;

                setTimeout(() => {
                    secondCriticalReady = true;
                }, 10000);
            }

            // WINNER CHECK
            if (firstFighter.health <= 0) {
                document.removeEventListener('keydown', keyDown);
                document.removeEventListener('keyup', keyUp);

                resolve(secondFighter);
            }

            if (secondFighter.health <= 0) {
                document.removeEventListener('keydown', keyDown);
                document.removeEventListener('keyup', keyUp);

                resolve(firstFighter);
            }
        }

        function keyUp(event) {
            pressedKeys[event.code] = false;
        }

        document.addEventListener('keydown', keyDown);
        document.addEventListener('keyup', keyUp);
    });
}

export function getDamage(attacker, defender) {
    const damage = getHitPower(attacker) - getBlockPower(defender);

    return damage > 0 ? damage : 0;
}

export function getHitPower(fighter) {
    const criticalHitChance = 1 + Math.random();

    return fighter.attack * criticalHitChance;
}

export function getBlockPower(fighter) {
    const dodgeChance = 1 + Math.random();

    return fighter.defense * dodgeChance;
}