import createElement from '../helpers/domHelper';
import renderArena from './arena';
import versusImg from '../../../resources/versus.png';
import { createFighterPreview } from './fighterPreview';
import fighterService from '../services/fightersService';

const fighterDetailsMap = new Map();

export async function getFighterInfo(fighterId) {
    if (fighterDetailsMap.has(fighterId)) {
        return fighterDetailsMap.get(fighterId);
    }

    const fighter = await fighterService.getFighterDetails(fighterId);

    fighterDetailsMap.set(fighterId, fighter);

    return fighter;
}

function startFight(selectedFighters) {
    renderArena(selectedFighters);
}

function resetSelection(selectedFighters, renderCallback) {
    selectedFighters.length = 0;

    document.querySelectorAll('.fighters___fighter').forEach(item => {
        item.style.border = '5px solid #ca9650';
        item.style.transform = 'scale(1)';
    });

    renderCallback(selectedFighters);
}

function createVersusBlock(selectedFighters, renderCallback) {
    const canStartFight = selectedFighters.length === 2;

    const container = createElement({
        tagName: 'div',
        className: 'preview-container___versus-block'
    });

    const image = createElement({
        tagName: 'img',
        className: 'preview-container___versus-img',
        attributes: { src: versusImg }
    });

    const fightBtn = createElement({
        tagName: 'button',
        className: `preview-container___fight-btn ${canStartFight ? '' : 'disabled'}`
    });

    fightBtn.innerText = 'Fight';

    if (canStartFight) {
        fightBtn.addEventListener('click', () => {
            startFight(selectedFighters);
        });
    }

    const resetBtn = createElement({
        tagName: 'button',
        className: 'preview-container___fight-btn'
    });

    resetBtn.innerText = 'Reset';

    resetBtn.style.marginTop = '10px';
    resetBtn.style.background = '#444';

    resetBtn.addEventListener('click', () => {
        resetSelection(selectedFighters, renderCallback);
    });

    container.append(image, fightBtn, resetBtn);

    return container;
}

function renderSelectedFighters(selectedFighters) {
    const fightersPreview = document.querySelector('.preview-container___root');

    const [playerOne, playerTwo] = selectedFighters;

    const firstPreview = createFighterPreview(playerOne, 'left');
    const secondPreview = createFighterPreview(playerTwo, 'right');

    const versusBlock = createVersusBlock(
        selectedFighters,
        renderSelectedFighters
    );

    fightersPreview.innerHTML = '';

    fightersPreview.append(firstPreview, versusBlock, secondPreview);
}

export function createFightersSelector() {
    let selectedFighters = [];

    return async (event, fighterId) => {
        const fighter = await getFighterInfo(fighterId);

        const fighterCard = event.currentTarget;

        const alreadySelected = selectedFighters.find(
            item => item?._id === fighter._id
        );

        if (alreadySelected) {
            selectedFighters = selectedFighters.filter(
                item => item._id !== fighter._id
            );

            fighterCard.style.border = '5px solid #ca9650';
            fighterCard.style.transform = 'scale(1)';
        } else if (selectedFighters.length < 2) {
            selectedFighters.push({ ...fighter });

            fighterCard.style.border = '5px solid #00e676';
            fighterCard.style.transform = 'scale(1.05)';
        }

        renderSelectedFighters(selectedFighters);
    };
}