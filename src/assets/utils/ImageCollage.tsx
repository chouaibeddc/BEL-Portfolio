// src/components/CompaniesSection/ImageCollage.tsx

import styled, { css, keyframes } from "styled-components";

export interface CollageImage {
  src: string;
  alt: string;
}

interface ImageCollageProps {
  mainImage: CollageImage;
  topImage: CollageImage;
  leftImage: CollageImage;
  bottomImage: CollageImage;
  /** Drives the entrance reveal — pass the result of an inView hook. Defaults
   *  to true so the component still renders correctly used on its own. */
  visible?: boolean;
}

interface SatelliteImageProps {
  $size: string;
  $top: string;
  $left: string;
  $delay: number;
  $visible: boolean;
}

const reducedMotion = css`
  @media (prefers-reduced-motion: reduce) {
    animation: none !important;
    transition: none !important;
  }
`;

/* ---------- motion ---------- */

const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
`;

/* ---------- layout ---------- */

/* Fluid width — never exceeds the viewport, so nothing inside can either */
const Wrapper = styled.div`
  position: relative;
  width: clamp(240px, 78vw, 420px);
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

/* Slow dashed ring — the one deliberate signature flourish */
const OrbitRing = styled.svg<{ $visible: boolean }>`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  color: ${({ theme }) => theme.colors.accent};
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transition: opacity ${({ theme }) => theme.transitions.slow};
  animation: ${spin} 50s linear infinite;
  transform-origin: 50% 50%;

  ${reducedMotion}
`;

const MainImageFrame = styled.div<{ $visible: boolean }>`
  position: absolute;
  top: 50%;
  left: 50%;

  width: 80%;
  aspect-ratio: 1;

  display: flex;
  justify-content: center;
  align-items: center;

  border-radius: ${({ theme }) => theme.radius.circle};
  overflow: hidden;

  box-shadow: 0 0 0 6px ${({ theme }) => theme.colors.background.body},
    ${({ theme }) => theme.shadows.md};

  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transform: translate(-50%, -50%) scale(${({ $visible }) => ($visible ? 1 : 0.92)});
  transition: opacity ${({ theme }) => theme.transitions.slow},
    transform ${({ theme }) => theme.transitions.slow}, box-shadow ${({ theme }) => theme.transitions.normal};

  &:hover {
    box-shadow: 0 0 0 6px ${({ theme }) => theme.colors.background.body},
      ${({ theme }) => theme.shadows.lg};
  }

  &:hover img {
    transform: scale(1.06);
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform ${({ theme }) => theme.transitions.slow};
  }

  ${reducedMotion}
`;

/* Anchored by top-left + size only, so top+size and left+size can never
   exceed 100% — this is what keeps every satellite inside the wrapper. */
const SatelliteImage = styled.img<SatelliteImageProps>`
  position: absolute;
  top: ${({ $top }) => $top};
  left: ${({ $left }) => $left};
  width: ${({ $size }) => $size};
  height: ${({ $size }) => $size};

  border-radius: ${({ theme }) => theme.radius.circle};
  object-fit: cover;

  box-shadow: 0 0 0 4px ${({ theme }) => theme.colors.background.body},
    ${({ theme }) => theme.shadows.sm};

  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transform: scale(${({ $visible }) => ($visible ? 1 : 0.7)});
  transition: opacity ${({ theme }) => theme.transitions.slow},
    transform ${({ theme }) => theme.transitions.slow};
  transition-delay: ${({ $visible, $delay }) => ($visible ? `${$delay}s` : "0s")};

  animation: ${float} 5s ease-in-out infinite;
  animation-delay: ${({ $delay }) => `${$delay}s`};

  ${reducedMotion}
`;

export default function ImageCollage({
  mainImage,
  topImage,
  leftImage,
  bottomImage,
  visible = true,
}: ImageCollageProps) {
  return (
    <Wrapper>
      <BlobWrapper>
        <BlobInner />
        <BlobOuter />
      </BlobWrapper>

      <OrbitRing $visible={visible} viewBox="0 0 100 100" aria-hidden="true">
        <circle
          cx="50"
          cy="50"
          r="46"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.6"
          strokeDasharray="2 6"
          strokeLinecap="round"
          opacity="0.5"
        />
      </OrbitRing>

      <MainImageFrame $visible={visible}>
        <img src={mainImage.src} alt={mainImage.alt} loading="lazy" decoding="async" />
      </MainImageFrame>

      <SatelliteImage
        $size="27%"
        $top="2%"
        $left="66%"
        $delay={0.15}
        $visible={visible}
        src={topImage.src}
        alt={topImage.alt}
        loading="lazy"
        decoding="async"
      />
      <SatelliteImage
        $size="24%"
        $top="40%"
        $left="0%"
        $delay={0.3}
        $visible={visible}
        src={leftImage.src}
        alt={leftImage.alt}
        loading="lazy"
        decoding="async"
      />
      <SatelliteImage
        $size="26%"
        $top="72%"
        $left="60%"
        $delay={0.45}
        $visible={visible}
        src={bottomImage.src}
        alt={bottomImage.alt}
        loading="lazy"
        decoding="async"
      />
    </Wrapper>
  );
}
