import { useState } from 'react';
import {
  AboutBlock,
  AboutContainer,
  AboutTitle,
  DesctiptionBlock,
  Des1,
  Video,
  VideoBlock
} from './About.styled';
import BackgroundSvg from '@assets/video.png';
import { useWindowSize } from 'react-use';

export const About = () => {
  const { width } = useWindowSize()
  
  return (
    <AboutContainer id="about">
      <AboutTitle>{width <= 425 ? 'О НАС' : 'О НАШЕЙ АКАДЕМИИ'}</AboutTitle>
      <AboutBlock>
        <VideoBlock>
          <Video src={BackgroundSvg} />
        </VideoBlock>
        <DesctiptionBlock>
          <Des1>
            <div
              style={{ borderTop: '3px solid #A69249', width: '30px' }}></div>
            Уникальный в своем роде проект Академия “Француз”, открывает свои
            двери для каждого!
          </Des1>
          <Des1>
            <div
              style={{
                borderBottom: '3px solid #A69249',
                width: '30px',
              }}></div>
            На одной образовательной площадке собраны разные курсы, которые
            очень актуальны в наше время.
          </Des1>
          <Des1>
            <div
              style={{
                borderBottom: '3px solid #A69249',
                width: '20px',
              }}></div>
            Присоединяйтесь и становитесь лучше вместе с нами!
          </Des1>
        </DesctiptionBlock>
      </AboutBlock>
    </AboutContainer>
  );
};
