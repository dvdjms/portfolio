import styled from 'styled-components';
import Tilt from 'react-parallax-tilt';
import { experiences } from '../constants';
import { motion } from "framer-motion";
import SectionTitle from './SectionTitle';

const Experience = () => {

    return (
        <>
        <Section id="experience">
        <SectionTitle value="EXPERIENCE" titleDirection={400} lineDirection={-400} />
            <ExperienceOuterContainer>
                {experiences.map((experience, index) => (
                    <motion.div
                        key={experience.title}
                        initial={{opacity: 0, y: 100}}
                        transition={{ type: "spring", stiffness: 20, delay: index * 0.2 }}
                        viewport={{ once: true }}
                        whileInView={{opacity: 1, y: 0}}
                    >
                        {/* height: 100% lets every card in a row match the tallest */}
                        <Tilt glareEnable={true} style={{ height: '100%' }}>
                            <ExperienceInnerContainer>
                                <H6>{experience.title}</H6>
                                {experience.period && <Period>{experience.period}</Period>}
                                <LineBreak></LineBreak>
                                <Paragraph>{experience.description}</Paragraph>
                                <Transferable>{experience.label ?? 'Transferable skills'}</Transferable>
                                <SkillList>
                                    {experience.skills.map((skill) => (
                                        <SkillTitle key={skill}>{skill}</SkillTitle>
                                    ))}
                                </SkillList>
                            </ExperienceInnerContainer>
                        </Tilt>
                    </motion.div>
                    )
                )}
            </ExperienceOuterContainer>
        </Section>
        </>
    );
};


const H6 = styled.h6`
    margin: 0 10px;
`;

const Period = styled.p`
    color: #6b6b80;
    font-size: 12px;
    margin: 6px 10px 0;
`;

// Heights follow the content, so longer cards don't overflow.
const Section = styled.section`
    border-bottom: solid #e8e8ea;
    text-align: center;
    padding-top: 80px;
    padding-bottom: 1px;
`;

const ExperienceOuterContainer = styled.div`
    margin: auto;
    margin-top: 10vh;
    margin-bottom: 20vh;
    width: 70%;
    justify-content: center;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: auto;
    gap: 3vh;
    @media (max-width: 978px) {
        gap: 1vh;
        width: 80%;
    };
    @media (max-width: 878px) {
        width: 90%;
    };
    @media (max-width: 778px) {
        gap: 2vh;
        grid-template-columns: repeat(1, 1fr);
        width: 40%;
    };
    @media (max-width: 678px) {
        width: 50%;
    };
    @media (max-width: 578px) {
        width: 70%;
    };
    @media (max-width: 368px) {
        width: 85%;
    };
`;

const ExperienceInnerContainer = styled.div`
    height: 100%;
    min-height: 420px;
    width: 100%;
    border: solid #05A1A7 3px;
    border-radius: 5px;
    padding: 18px 0 12px;
    @media (max-width: 976px) {
        font-size: 12px;
    };
    @media (max-width: 778px) {
        min-height: 0;
    };
    @media (max-width: 578px) {
        width: 95%;
    };
    @media (max-width: 368px) {
        width: 100%;
    };
`;

const SkillList = styled.ul`
    padding: 0 10px;
    margin: 0;
`;

const SkillTitle = styled.li`
    list-style: none;
    margin-bottom: 1vh;
`;

const Paragraph = styled.p`
    min-height: 90px;
    margin-left: .5vw;
    margin-right: .5vw;
    margin-top: 2vh;
    text-align: left;
    padding: 1vh;
`;

const LineBreak = styled.div`
    background: #E31A6D;
    height: 4px;
    margin: auto;
    margin-top: 20px;
    width: 45%;
`;

const Transferable = styled.div`
    background-color: #05A1A7;
    color: white;
    font-weight: 600;
    font-size: 2.2vh;
    padding-top: 3px;
    border-top-right-radius: 15px;
    border-bottom-right-radius: 15px;
    margin-bottom: 3vh;
    min-height: 4vh;
    width: fit-content;
    padding: 3px 18px 3px 12px;
`;


export default Experience;
