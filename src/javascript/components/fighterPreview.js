import createElement from '../helpers/domHelper';

export function createFighterImage(fighter) {
    const { source, name } = fighter;
    const attributes = {
        src: source,
        title: name,
        alt: name
    };
    const imgElement = createElement({
        tagName: 'img',
        className: 'fighter-preview___img',
        attributes
    });

    imgElement.style.maxHeightt = '220px';

    return imgElement;
}

export function createFighterPreview(fighter, position) {
    const positionClassName =
        position === 'right'
            ? 'fighter-preview___right'
            : 'fighter-preview___left';

    const fighterElement = createElement({
        tagName: 'div',
        className: `fighter-preview___root ${positionClassName}`
    });

    if (!fighter) {
        const emptyText = createElement({
            tagName: 'h2'
        });

        emptyText.innerText = 'Select Fighter';
        emptyText.style.color = 'white';
        emptyText.style.opacity = '0.7';

        fighterElement.append(emptyText);

        return fighterElement;
    }

    const image = createFighterImage(fighter);

    const name = createElement({ tagName: 'h2' });
    const health = createElement({ tagName: 'p' });
    const attack = createElement({ tagName: 'p' });
    const defense = createElement({ tagName: 'p' });

    fighterElement.style.background = 'rgba(0,0,0,0.45)';
    fighterElement.style.padding = '15px';
    fighterElement.style.borderRadius = '12px';
    fighterElement.style.backdropFilter = 'blur(3px)';

    name.innerText = fighter.name;
    health.innerText = `Health: ${fighter.health}`;
    attack.innerText = `Attack: ${fighter.attack}`;
    defense.innerText = `Defense: ${fighter.defense}`;

    [name, health, attack, defense].forEach(item => {
        item.style.color = 'white';
        item.style.margin = '5px 0';
    });

    fighterElement.append(image, name, health, attack, defense);

    return fighterElement;
}
