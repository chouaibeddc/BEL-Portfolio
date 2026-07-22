// src/components/CompaniesSection/ImageCollage.tsx

import styled from "styled-components";

export interface CollageImage {
  src: string;
  alt: string;
}

interface ImageCollageProps {
  mainImage: CollageImage;
  topImage: CollageImage;
  leftImage: CollageImage;
  bottomImage: CollageImage;
}

interface SatelliteImageProps {
  $size: string;
  $top?: string;
  $bottom?: string;
  $left?: string;
  $right?: string;
}

const Wrapper = styled.div`
  position: relative;
  width: 100%;
  max-width: 460px;
  aspect-ratio: 1 / 1;
  margin: 0 auto;
`;

const BlobWrapper = styled.div`
  position: absolute;
  inset: 0;

  display: flex;
  align-items: center;
  justify-content: center;
`;

const BlobOuter = styled.div`
  position: absolute;
  width: 85%;
  height: 85%;
  border-radius: ${({ theme }) => theme.radius.circle};
  background: #d0e6e7;
`;

const BlobInner = styled.div`
  position: absolute;
  width: 109%;
  height: 109%;
  border-radius: ${({ theme }) => theme.radius.circle};
  background: ${({ theme }) => theme.colors.background.section};
`;

const MainImageFrame = styled.div`
  position: absolute;

  top: 50%;
  left: 50%;

  transform: translate(-50%, -50%);

  width: 84%;
  aspect-ratio: 1;

  display: flex;
  justify-content: center;
  align-items: center;

  border-radius: ${({ theme }) => theme.radius.circle};
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadows.md};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const SatelliteImage = styled.img<SatelliteImageProps>`
  position: absolute;
  top: ${({ $top }) => $top};
  bottom: ${({ $bottom }) => $bottom};
  left: ${({ $left }) => $left};
  right: ${({ $right }) => $right};

  width: ${({ $size }) => $size};
  height: ${({ $size }) => $size};

  border-radius: ${({ theme }) => theme.radius.circle};
  overflow: hidden;
  width: 44%;
  height: 44%;
`;

export default function ImageCollage({
  mainImage,
  topImage,
  leftImage,
  bottomImage,
}: ImageCollageProps) {
  return (
    <Wrapper>
      <BlobWrapper>
        <BlobInner />
        <BlobOuter />
      </BlobWrapper>
      <MainImageFrame>
        <img src={mainImage.src} alt={mainImage.alt} />
      </MainImageFrame>

      <SatelliteImage
        $size="30%"
        $bottom="70%"
        $left="58%"
        src={topImage.src}
        alt={topImage.alt}
      />
      <SatelliteImage
        $size="26%"
        $top="30%"
        $right="74%"
        src={leftImage.src}
        alt={leftImage.alt}
      />
      <SatelliteImage
        $size="28%"
        $top="70%"
        $left="68%"
        src={bottomImage.src}
        alt={bottomImage.alt}
      />
    </Wrapper>
  );
}
