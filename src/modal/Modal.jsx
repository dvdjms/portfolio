import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import styled from 'styled-components';
import './Modal.css'
import Arrow from '../assets/images/arrow_right.webp';

// Matches Bootstrap 4's .fade transition (0.15s) plus a little slack.
const FADE_MS = 200;
const SLIDE_INTERVAL_MS = 5000;

const FOCUSABLE = 'a[href], button:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])';

// A project's detail dialog. Uses Bootstrap 4's modal and carousel CSS classes,
// with the behaviour (open/close, focus, slides) handled here in React.
const Modal = ({ project, onClose }) => {
    const [visible, setVisible] = useState(false);
    const dialogRef = useRef(null);
    const closingRef = useRef(false);

    const close = useCallback(() => {
        if (closingRef.current) return;
        closingRef.current = true;
        setVisible(false);
        setTimeout(onClose, FADE_MS);
    }, [onClose]);

    // Fade in, lock page scrolling, and put focus inside the dialog.
    // On unmount, restore scrolling and return focus to whatever opened it.
    useEffect(() => {
        const previouslyFocused = document.activeElement;
        document.body.classList.add('modal-open');
        const frame = requestAnimationFrame(() => setVisible(true));
        dialogRef.current?.focus();
        return () => {
            cancelAnimationFrame(frame);
            document.body.classList.remove('modal-open');
            previouslyFocused?.focus?.();
        };
    }, []);

    // Esc closes; Tab stays inside the dialog.
    const handleKeyDown = (event) => {
        if (event.key === 'Escape') {
            event.stopPropagation();
            close();
            return;
        }
        if (event.key !== 'Tab') return;
        const focusable = [...dialogRef.current.querySelectorAll(FOCUSABLE)];
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    };

    const titleId = `project-modal-title-${project.modalNumber}`;
    const link = project.githublink || project.website;

    // Rendered into <body> so animated (transformed) parents can't offset it.
    return createPortal(
        <>
            <div className={`modal-backdrop fade${visible ? ' show' : ''}`} />
            <div
                className={`modal fade${visible ? ' show' : ''}`}
                style={{ display: 'block' }}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                tabIndex={-1}
                ref={dialogRef}
                onKeyDown={handleKeyDown}
                // A click on the dimmed area (outside the dialog box) closes it.
                onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}
            >
                <ModalSizePosition className="modal-dialog">
                    <div className="modal-content">
                        <ModalBody className="modal-body">
                            {project.isVideo ? (
                                <Video controls>
                                    <source src={project.video} type="video/mp4" />
                                </Video>
                            ) : (
                                <Carousel
                                    title={project.title}
                                    images={[project.imageOne, project.imageTwo, project.imageThree]}
                                />
                            )}
                        </ModalBody>

                        <ModalTitle id={titleId}>{project.title}</ModalTitle>
                        <ModalSubTitle>{project.subtitle}</ModalSubTitle>
                        <Paragraph>{project.paragraph}</Paragraph>

                        <Footer>
                            <GitButton href={link} target="_blank" rel="noreferrer">
                                {project.githublink ? "Github Repository" : "Visit Website"}
                            </GitButton>
                            <CloseButton type="button" className="btn btn-default" onClick={close}>Close</CloseButton>
                        </Footer>
                    </div>
                </ModalSizePosition>
            </div>
        </>,
        document.body
    );
};


// Image slideshow using Bootstrap 4's carousel classes. Advances every few
// seconds unless the visitor is hovering, focused inside it, or prefers
// reduced motion.
const Carousel = ({ title, images }) => {
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const count = images.length;

    const go = (next) => setIndex((next + count) % count);

    useEffect(() => {
        const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        if (paused || reducedMotion) return;
        const timer = setInterval(() => setIndex((i) => (i + 1) % count), SLIDE_INTERVAL_MS);
        return () => clearInterval(timer);
    }, [paused, count, index]);

    const handleKeyDown = (event) => {
        if (event.key === 'ArrowLeft') go(index - 1);
        if (event.key === 'ArrowRight') go(index + 1);
    };

    return (
        <div
            className="carousel slide"
            aria-roledescription="carousel"
            aria-label={`${title} screenshots`}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onKeyDown={handleKeyDown}
        >
            <ol className="carousel-indicators">
                {images.map((_, i) => (
                    <li key={i} className={i === index ? 'active' : undefined}>
                        <IndicatorButton
                            type="button"
                            aria-label={`Show screenshot ${i + 1}`}
                            aria-current={i === index ? 'true' : undefined}
                            onClick={() => go(i)}
                        />
                    </li>
                ))}
            </ol>
            <div className="carousel-inner">
                {images.map((src, i) => (
                    <div
                        key={i}
                        className={`carousel-item${i === index ? ' active' : ''}`}
                        aria-hidden={i !== index}
                    >
                        <img src={src} className="d-block w-100" alt={`${title} screenshot ${i + 1} of ${count}`} />
                    </div>
                ))}
            </div>
            <ControlButton type="button" className="carousel-control-prev" aria-label="Previous screenshot" onClick={() => go(index - 1)}>
                <ArrowLeftImage src={Arrow} alt="" />
            </ControlButton>
            <ControlButton type="button" className="carousel-control-next" aria-label="Next screenshot" onClick={() => go(index + 1)}>
                <ArrowRightImage src={Arrow} alt="" />
            </ControlButton>
        </div>
    );
};


const ModalTitle = styled.h4`
    color: #000000da;
    font-weight: bold;
    margin-top: 0.6vw;
    padding-left: 1.6vw;
    text-align: left;
    @media (max-width: 468px) {
        margin-bottom: 20px;
        padding-left: 13px;
    };
    @media (max-width: 368px) {
        margin-bottom: 15px;
        padding-left: 13px;
    };
`;

const ModalSubTitle = styled.h6`
    color: #a0a0a0;
    font-weight: bold;
    padding-bottom: 1.3vw;
    text-align: left;
    margin: 0 1.6vw 0 1.6vw;
    border-bottom: solid lightgray;
    @media (max-width: 468px) {
        padding-bottom: 20px;
        padding-left: 7px;
    };
    @media (max-width: 368px) {
        padding-bottom: 10px;
        padding-left: 7px;
    };
`;

const Paragraph = styled.p`
    font-size: 13.8px;
    min-height: 8vh;
    margin: 1.3vw 2vw 0 1.6vw;
    text-align: left;
    @media (max-width: 568px) {
        min-height: 15vh;
        margin-top: 10px;
        padding: 5px;
    };
    @media (max-width: 468px) {
        min-height: 17vh;
    };
`;

const ModalSizePosition = styled.div`
    margin-top: 1vw;
    @media (max-width: 468px) {
        margin: 0;
    };
`;

const ModalBody = styled.div`
    background-color: #F5f5f5;
    border-bottom-color: #ffecec;
    border-bottom-style: solid;
    border-bottom-width: .15vw;
    margin-bottom: 3vh;
`;

const Footer = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 1vw 1vw 1rem 1.6vw;
    @media (max-width: 468px) {
        margin-top: 4vh;
    };
`;

const GitButton = styled.a`
    color: white;
    background-color: #E31A6D;
    display: inline-flex;
    align-items: center;
    height: 40px;
    padding: 0 1vw;
    &:hover {
        background-color: transparent;
        color: #E31A6D;
        text-decoration: none;
    };
    @media (max-width: 468px) {
        font-size: 14px;
        margin: 0px 0px 0px 5px;
        padding: 0 12px;
    };
`;

const CloseButton = styled.button``;

const ControlButton = styled.button`
    background: none;
    border: 0;
    padding: 0;
`;

const IndicatorButton = styled.button`
    display: block;
    width: 100%;
    height: 100%;
    background: none;
    border: 0;
    padding: 0;
`;

const ArrowRightImage = styled.img`
    margin-left: 6vh;
    width: 45px;
`;

const ArrowLeftImage = styled.img`
    margin-right: 6vh;
    transform: rotate(180deg);
    width: 45px;
`;

const Video = styled.video`
    display: block;
    height: auto;
    width: 100%;
`;

export default Modal;
