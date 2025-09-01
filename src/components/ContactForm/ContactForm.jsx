import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addContact } from '../../redux/contactsSlice';

import css from './ContactForm.module.css';

export default function ContactForm() {
    const [name, setName] = useState('');
    const [number, setNumber] = useState('');
    const dispatch = useDispatch();
    const contacts = useSelector(state => state.contacts.items);

    const handleSubmit = e => {
        e.preventDefault();

        const isDuplicate = contacts.some(
            contact => contact.name.toLowerCase() === name.toLowerCase()
        );

        if (isDuplicate) {
            alert(`${name} is already in contacts`);
            return;
        }

        dispatch(addContact(name, number));
        setName('');
        setNumber('');
    };

    return (
        <form onSubmit={handleSubmit} className={css.form}>
            <input
                type="text"
                name="name"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Name"
                className={css.input}
                required
            />

            <input
                type="tel"
                name="number"
                value={number}
                onChange={e => setNumber(e.target.value)}
                placeholder="Phone number (10 digits)"
                className={css.input}
                pattern="\d{10}"
                title="Must be 10 digits"
                required
            />

            <button type="submit" className={css.button}>
                Add contact
            </button>
        </form>
    );
}
