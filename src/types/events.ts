import { ChangeEvent, FormEvent } from 'react';

export type InputChangeEvent = ChangeEvent<HTMLInputElement | HTMLTextAreaElement>;
export type FormSubmitEvent = FormEvent<HTMLFormElement>; 