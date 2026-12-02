import styled from 'styled-components';
import { skills } from '../constants';
import Tilt from 'react-parallax-tilt';
import { motion } from "framer-motion";
import SectionTitle from './SectionTitle';

const Skills = () => {

    return (
        <Section id="skills">
            <SectionTitle value="SKILLS" titleDirection={-400} lineDirection={400} />
            <Groups>
                {skills.map((group) => {
                    const small = group.featured === false;
                    return (
                        <Group key={group.title}>
                            <GroupTitle $small={small}>{group.title}</GroupTitle>
                            <IconContainer>
                                {group.skills.map((skill, index) => (
                                    <motion.div
                                        key={skill.name}
                                        // Slide up rather than in from the left: a tile pushed
                                        // off-screen sideways never counts as "in view" on
                                        // narrow screens, so it would never appear.
                                        initial={{ opacity: 0, y: 40 }}
                                        transition={{ type: "spring", stiffness: 100, delay: index * 0.05 }}
                                        viewport={{ once: true }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                    >
                                        <Tilt scale="1.3" tiltMaxAngleX="40" tiltMaxAngleY="40">
                                            <SkillTile $small={small}>
                                                <Icon $small={small} src={skill.icon} alt="" />
                                                <IconName $small={small}>{skill.name}</IconName>
                                            </SkillTile>
                                        </Tilt>
                                    </motion.div>
                                ))}
                            </IconContainer>
                        </Group>
                    );
                })}
            </Groups>
        </Section>
    );
};


const Groups = styled.div`
    width: 70vw;
    margin: 50px auto 0;
    @media (max-width: 1020px) {
        width: 85vw;
    };
    @media (max-width: 578px) {
        width: 95vw;
    };
`;

const Group = styled.div`
    margin-bottom: 40px;
`;

const GroupTitle = styled.h3`
    color: #161639;
    font-family: Arial, Helvetica, sans-serif;
    font-size: ${({ $small }) => ($small ? '15px' : '18px')};
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    opacity: ${({ $small }) => ($small ? 0.7 : 1)};
    margin-bottom: 5px;
`;

const IconContainer = styled.div`
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
`;

// Main groups get slightly larger tiles than the "also worked with" row.
const SkillTile = styled.div`
    width: ${({ $small }) => ($small ? '90px' : '100px')};
    padding: 12px 4px;
    @media (max-width: 578px) {
        width: ${({ $small }) => ($small ? '76px' : '82px')};
        padding: 10px 2px;
    };
`;

const IconName = styled.p`
    margin: 8px 0 0;
    font-size: ${({ $small }) => ($small ? '11px' : '12px')};
    color: #10c2c9;
`;

const Icon = styled.img`
    height: ${({ $small }) => ($small ? '40px' : '50px')};
    width: ${({ $small }) => ($small ? '40px' : '50px')};
    object-fit: contain;
    @media (max-width: 578px) {
        height: ${({ $small }) => ($small ? '34px' : '40px')};
        width: ${({ $small }) => ($small ? '34px' : '40px')};
    };
`;


const Section = styled.section`
    height: 120vh;
    border-bottom: solid #e8e8ea;
    text-align: center;
    padding-top: 80px;
    background-color: #F5f5f5;
    height: fit-content;
    padding-bottom: 20vh;
`;


export default Skills;
