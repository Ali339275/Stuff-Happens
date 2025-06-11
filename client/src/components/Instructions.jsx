import { Routes, Route, useNavigate } from 'react-router-dom';
import Button from 'react-bootstrap/Button';

function Instructions() {

    const navigate = useNavigate();
    const handleBack = () => {
        navigate('/');
    }

    return (
        <div style={styles.container}>
            <img
                src="/welcome_image.png"
                alt="Game Background"
                style={styles.backgroundImage}
            />

            <div style={styles.instructionsWrapper}>
                <table style={styles.instructionsTable}>
                    <tbody>
                        <tr>
                            <td>
                                <p><strong>Objective:</strong><br />
                                    Place incoming “horrible situation” cards in the correct position among your existing cards based on their hidden <em>bad luck index</em>. Win by collecting 6 cards. Lose after 3 incorrect placements.
                                </p>

                                <hr />

                                <h4>🔹 How to Play</h4>
                                <ol>
                                    <li><strong>Starting Setup:</strong><br />
                                        You begin with 3 random cards showing a name, image, and known bad luck index.
                                    </li>
                                    <li><strong>Each Round:</strong><br />
                                        A new situation (card) is presented, showing <strong>only its name and image</strong>.<br />
                                        Decide where its <strong>hidden bad luck index</strong> fits among your current cards.<br />
                                        You have <strong>30 seconds</strong> to make your choice.
                                    </li>
                                    <li><strong>Outcomes:</strong><br />
                                        <ul>
                                            <li><strong>Correct Guess:</strong> The card is added to your hand with full details revealed.</li>
                                            <li><strong>Incorrect Guess / Timeout:</strong> The card is discarded and cannot reappear.</li>
                                        </ul>
                                    </li>
                                    <li><strong>Progression:</strong><br />
                                        Win the game by collecting <strong>6 cards</strong>.<br />
                                        Lose the game after <strong>3 incorrect placements</strong>.
                                    </li>
                                </ol>

                                <hr />

                                <h4>🔐 Registered Users</h4>
                                <ul>
                                    <li>Play full games until win/loss.</li>
                                </ul>

                                <h4>👤 Anonymous Users</h4>
                                <ul>
                                    <li>Can play <strong>one-round demo games only</strong>.</li>
                                </ul>

                                

                            </td>
                        </tr>
                    </tbody>
                </table>
                <Button variant="primary" style={styles.button} onClick={handleBack}>
                    Back to Home
                </Button>
            </div>
        </div>
    )
}
const styles = {
    container: {
        position: 'relative',
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
    },
    backgroundImage: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        transform: 'scale(1.0)',      // 👈 zoom out the image
        transformOrigin: 'center',
        zIndex: 0,
    },
    overlay: {
        position: 'absolute',
        top: '75%',  // moved lower (was 60%)
        left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '2rem',
    },
    instructionsWrapper: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 2,
        maxWidth: '100vw',  // take full width
        maxHeight: '90vh',  // almost full height
        overflowY: 'auto',
        padding: '4rem',
      },
      instructionsTable: {
        width: '100%',
        backgroundColor: 'rgba(245, 245, 220, 0.9)', // semi-transparent beige
        borderRadius: '15px',
        padding: '1.5rem',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.15)',
        fontSize: '1.6rem',       // increase base text size
        lineHeight: '1.8',        // improve readability
      },
    topButtons: {
        display: 'flex',
        gap: '2rem',
    },
    button: {
        position: 'relative',
        fontSize: '1.5rem',       // ~2x default size
        padding: '1rem 2rem',
        marginTop: '1.5rem'
    },
};

export default Instructions;