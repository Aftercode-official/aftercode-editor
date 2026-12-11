import PropTypes from 'prop-types';
import React from 'react';
import Modal from '../modal/modal.jsx';

import styles from './addons-modal.css';

const AddonsModal = ({addonId, aftercodeMode, onClose}) => {
    const path = process.env.ROUTING_STYLE === 'wildcard' ? 'addons' : 'addons.html';
    const hash = typeof addonId === 'string' ? `#${encodeURIComponent(addonId)}` : '';
    const mode = aftercodeMode ? '?aftercodeMode=1' : '';
    const src = `${process.env.ROOT}${path}${mode}${hash}`;

    return (
        <Modal
            className={styles.modalContent}
            contentLabel="Addons"
            headerClassName={styles.modalHeader}
            id="addons"
            onRequestClose={onClose}
        >
            <div className={styles.content}>
                <iframe
                    src={src}
                    title="Addon settings"
                />
            </div>
        </Modal>
    );
};

AddonsModal.propTypes = {
    addonId: PropTypes.string,
    aftercodeMode: PropTypes.bool,
    onClose: PropTypes.func.isRequired
};

export default AddonsModal;
