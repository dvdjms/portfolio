import React, { useRef, useState } from 'react';
import styled from 'styled-components';
import emailjs from '@emailjs/browser';

const Contact = () => {

    const form = useRef();
    // 'idle' | 'sending' | 'sent' | 'error'
    const [status, setStatus] = useState('idle');

    const sendEmail = (e) => {
        e.preventDefault();
        setStatus('sending');
        emailjs.sendForm('service_d2kdr4l', 'template_ehxsiyd', form.current, 'J7wxA5qfiDgak0tca')
            .then(() => {
                form.current.reset();
                setStatus('sent');
            }, () => {
                setStatus('error');
            });
    };

    return (
        <>
        <Section id="contact">
            <Triangle></Triangle>
            <SectionTitle>CONTACT</SectionTitle>
            <Paragraph>Have a question or want to work with me?</Paragraph>
            <Message>
                <form ref={form} onSubmit={sendEmail}>
                    <VisuallyHidden as="label" htmlFor="user_name">Name</VisuallyHidden>
                    <Input id="user_name" name="user_name" placeholder="Name" type="text" autoComplete="name" required></Input><br></br>
                    <VisuallyHidden as="label" htmlFor="user_email">Email</VisuallyHidden>
                    <Input id="user_email" name="user_email" placeholder="Email" type="email" autoComplete="email" required></Input><br></br>
                    <VisuallyHidden as="label" htmlFor="user_message">Message</VisuallyHidden>
                    <Textarea id="user_message" name="message" placeholder="Message" required></Textarea><br></br>
                    <SendButton type="submit" disabled={status === 'sending'}>{status === 'sending' ? "Sending..." : "Send"}</SendButton>
                </form>
            </Message>
            <div role="status" aria-live="polite">
                {status === 'sent' && <StatusMessage>Email sent successfully</StatusMessage>}
                {status === 'error' && <StatusMessage>Sorry, your message couldn't be sent. Please try again, or reach me on LinkedIn.</StatusMessage>}
            </div>
        </Section>
        </>
    );
};

const VisuallyHidden = styled.span`
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
`;

const StatusMessage = styled.div`
    color: #F5f5f5;
    background-color: #E31A6D;
    border-radius: 5px;
    min-height: 30px;
    text-align: center;
    width: fit-content;
    max-width: 90%;
    margin: auto;
    padding: 3px 12px;
`;


const SectionTitle = styled.h1`
    font-family: Arial, Helvetica, sans-serif;
    font-size: 30px;
    font-weight: 550;
    color: #F5f5f5;
    margin-top: 7vh;
    @media (max-width: 768px) {
        font-size: 20px;
    };
`;

const Section = styled.section`
    height: 710px;
    text-align: center;
    background-color: #252934;
    border-top: #F5f5f5;
    @media (max-width: 768px) {
        height: 680px;
    };
    @media (max-width: 568px) {
        height: 660px;
    };
    @media (max-width: 368px) {
        height: 630px;
    };
    @media (max-width: 320px) {
        height: 590px;
    };
`;

const Triangle = styled.div`
    width: 0;
	height: 0;
	border-left: 50vw solid transparent;
	border-right: 50vw solid transparent;
	border-top: 12vh solid #F5f5f5;
`;

const Paragraph = styled.p`
    margin-top: 7vh;
    color: #10c2c9;
`;

const Message = styled.div`
    height: 250px;
    align-content: left;
    margin: auto;
    margin-top: 4vh;
    padding: 15px;
    width: 40%;
    @media (max-width: 1020px) {
        width: 50%;
    };
    @media (max-width: 768px) {
        width: 60%;
    };
    @media (max-width: 568px) {
        width: 90%;
    };
`;

const Input = styled.input`
    background-color: #1b242f;
    border-style: none;
    color: white;
    font-size: 14px;
    font-family: 'Trebuchet MS', 'Lucida Sans Unicode', sans-serif;
    margin-bottom: 3px;
    padding: 10px 15px;
    width: 100%;
    min-width: 200px;
    &:focus {
        outline: none;
    }
;`

const Textarea = styled.textarea`
    background-color: #1b242f;
    border-style: none;
    color: white;
    font-size: 14px;
    font-family: 'Trebuchet MS', 'Lucida Sans Unicode', sans-serif;
    height: 120px;
    margin-bottom: 7px;
    max-height: 200px;
    padding: 10px 15px;
    width: 100%;
    min-width: 200px;
    &:focus {
        outline: none;
    }
;`

const SendButton = styled.button`
    background: transparent;
    border: solid 1px white;
    color: white;
    float: right;
    height: 40px;
    width: 85px;
    transition: .5s;
    &:hover {
        background-color: #10c2c9;
        border-color: #10c2c9;
    }
    &:active {
        background-color: #E31f5D;
    }
`;


export default Contact;
