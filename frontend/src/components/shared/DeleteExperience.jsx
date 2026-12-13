import { useRef, useState } from 'react';
import PropTypes from 'prop-types';
import styles from './DeleteExperience.module.css';
function DeleteExperience({ title, onConfirm }) {
  const dialog = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function remove() {
    setBusy(true);
    try {
      await onConfirm();
    } catch (failure) {
      setBusy(false);
      setError(failure.message);
    }
  }
  return (
    <>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => {
          setError('');
          dialog.current.showModal();
        }}
      >
        Delete experience
      </button>
      <dialog
        ref={dialog}
        className={styles.modal}
        aria-labelledby="delete-title"
        aria-describedby="delete-warning"
        onCancel={(event) => {
          if (busy) event.preventDefault();
        }}
      >
        <h2 id="delete-title">Delete this experience?</h2>
        <p id="delete-warning">“{title}” will be permanently removed. You can’t undo this.</p>
        {error && <p role="alert">{error}</p>}
        <div>
          <button type="button" disabled={busy} onClick={() => dialog.current.close()}>
            Cancel
          </button>
          <button type="button" disabled={busy} onClick={remove}>
            {busy ? 'Deleting…' : 'Delete permanently'}
          </button>
        </div>
      </dialog>
    </>
  );
}
DeleteExperience.propTypes = {
  title: PropTypes.string.isRequired,
  onConfirm: PropTypes.func.isRequired,
};
export default DeleteExperience;
