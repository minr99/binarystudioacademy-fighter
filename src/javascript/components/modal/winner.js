import showModal from './modal';
import createElement from '../../helpers/domHelper';

export default function showWinnerModal(fighter) {
    const bodyElement = createElement({
        tagName: 'div',
        className: 'modal-body'
    });

    bodyElement.style.textAlign = 'center';

    const title = createElement({
        tagName: 'h2'
    });

    title.innerText = `${fighter.name} Wins The Battle!`;

    title.style.color = '#d62828';

    const image = createElement({
        tagName: 'img',
        attributes: {
            src: fighter.source,
            alt: fighter.name
        }
    });

    image.style.maxHeight = '300px';

    const message = createElement({
        tagName: 'p'
    });

    message.innerText = 'A legendary battle has ended.';
    message.style.fontSize = '18px';

    const backBtn = createElement({
        tagName: 'button'
    });

    backBtn.innerText = 'Back To Menu';

    backBtn.style.padding = '10px 20px';
    backBtn.style.marginTop = '20px';
    backBtn.style.cursor = 'pointer';

    backBtn.addEventListener('click', () => {
        window.location.reload();
    });

    bodyElement.append(title, image, message, backBtn);

    showModal({
        title: 'Battle Finished',
        bodyElement
    });
}