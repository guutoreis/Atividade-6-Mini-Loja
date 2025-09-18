import styled, { keyframes } from "styled-components";

// Animação de pulsação
const pulse = keyframes`
  0% { opacity: 1; }
  50% { opacity: 0.5; }
  100% { opacity: 1; }
`;

// Animação de shimmer
const shimmer = keyframes`
  0% { background-position: -200px 0; }
  100% { background-position: 200px 0; }
`;

// Container do card skeleton
const SkeletonCard = styled.div`
  background: ${(props) => props.theme.colors.surface};
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: ${(props) => props.theme.borderRadius.md};
  overflow: hidden;
  display: flex;
  flex-direction: column;
  animation: ${pulse} 1.5s infinite;
`;

const SkeletonImage = styled.div`
  width: 100%;
  height: 200px;
  background: linear-gradient(
    90deg,
    ${(props) => props.theme.colors.border} 25%,
    ${(props) => props.theme.colors.textMuted} 50%,
    ${(props) => props.theme.colors.border} 75%
  );
  background-size: 200px 100%;
  animation: ${shimmer} 1.5s infinite;
`;

const SkeletonContent = styled.div`
  padding: ${(props) => props.theme.spacing.lg};
  display: flex;
  flex-direction: column;
  gap: ${(props) => props.theme.spacing.sm};
`;

const SkeletonLine = styled.div`
  height: 16px;
  background: ${(props) => props.theme.colors.border};
  border-radius: ${(props) => props.theme.borderRadius.sm};
`;

const SkeletonTitle = styled(SkeletonLine)`
  width: 80%;
  height: 20px;
`;

const SkeletonPrice = styled(SkeletonLine)`
  width: 40%;
  height: 18px;
`;

const SkeletonRating = styled(SkeletonLine)`
  width: 60%;
  height: 16px;
`;

const SkeletonButton = styled(SkeletonLine)`
  height: 36px;
  margin-top: ${(props) => props.theme.spacing.sm};
`;

function Skeleton() {
  return (
    <SkeletonCard>
      <SkeletonImage />
      <SkeletonContent>
        <SkeletonTitle />
        <SkeletonPrice />
        <SkeletonRating />
        <SkeletonButton />
      </SkeletonContent>
    </SkeletonCard>
  );
}

export default Skeleton;
