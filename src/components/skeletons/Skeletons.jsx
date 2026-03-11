
import styled, { keyframes } from 'styled-components';

// The pulsing animation used by all skeletons
const pulse = keyframes`
  0% { background-color: #edf2f7; }
  50% { background-color: #e2e8f0; }
  100% { background-color: #edf2f7; }
`;

const SkeletonBox = styled.div`
  animation: ${pulse} 1.5s infinite ease-in-out;
  border-radius: ${props => props.$radius || '8px'};
  width: ${props => props.$width || '100%'};
  height: ${props => props.$height || '20px'};
  margin-bottom: ${props => props.$mb || '0'};
`;


// 1. Skeleton for the Appointment List (A stack of cards)
export const ListSkeleton = ({ count  }) => {
  // Create an array of exactly 'count' length
  const skeletonArray = Array.from({ length: count });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <SkeletonBox $height="40px" $width="200px" $mb="20px" />
      {skeletonArray.map((_, index) => (
        <SkeletonBox key={index} $height="120px" /> 
      ))}
    </div>
  );
};
// 2. Skeleton for the Add Appointment Form (A form block)
export const FormSkeleton = () => (
  <div style={{ display: 'flex', justifyContent: 'center' }}>
    <div style={{ width: '100%', maxWidth: '450px', padding: '32px', background: '#fff', borderRadius: '12px', border: '1px solid #eaeaea' }}>
      <SkeletonBox $height="30px" $width="50%" $mb="30px" style={{ margin: '0 auto 30px' }} /> {/* Form Title */}
      <SkeletonBox $height="20px" $width="30%" $mb="8px" /> {/* Label */}
      <SkeletonBox $height="45px" $mb="20px" /> {/* Input */}
      <SkeletonBox $height="20px" $width="30%" $mb="8px" /> {/* Label */}
      <SkeletonBox $height="45px" $mb="20px" /> {/* Input */}
      <SkeletonBox $height="20px" $width="30%" $mb="8px" /> {/* Label */}
      <SkeletonBox $height="45px" $mb="20px" /> {/* Input */}
      <SkeletonBox $height="50px" $mb="10px" $radius="8px" /> {/* Button */}
    </div>
  </div>
);

// 3. Skeleton for the Doctor Overview (A grid of stat cards)
export const OverviewSkeleton = ({count}) => {
  const skeletonArray = Array.from({ length: count });
  return(
  <div>
    <SkeletonBox $height="40px" $width="250px" $mb="30px" /> {/* Title */}
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
      {skeletonArray.map((_, index) => (
         <SkeletonBox key={index} $height="140px" /> /* Stat card placeholders */
      ))}
    </div>
  </div>
  )
};