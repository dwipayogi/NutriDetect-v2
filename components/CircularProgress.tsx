import Svg, { Circle, Path, Text } from 'react-native-svg';

import { Colors } from '@/constant/Colors';

export default function CircularProgress({ percentage }: { percentage: number }) {
  const radius = 120;
  const strokeWidth = 24;
  const center = radius + strokeWidth;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <Svg width={center * 2} height={center * 2}>
      <Path
        d={`
          M ${center} ${strokeWidth}
          A ${radius} ${radius} 0 ${99 > 50 ? 1 : 0} 1 
          ${center + radius * Math.sin(2 * Math.PI * 99 / 100)}
          ${center - radius * Math.cos(2 * Math.PI * 99 / 100)}
        `}
        stroke={Colors.Blue50}
        strokeWidth={strokeWidth}
        strokeDashoffset={strokeDashoffset}
        fill="none"
        strokeLinecap="round"
      />
      <Path
        d={`
          M ${center} ${strokeWidth}
          A ${radius} ${radius} 0 ${percentage > 50 ? 1 : 0} 1 
          ${center + radius * Math.sin(2 * Math.PI * percentage / 100)}
          ${center - radius * Math.cos(2 * Math.PI * percentage / 100)}
        `}
        stroke={Colors.Blue700}
        strokeWidth={strokeWidth}
        strokeDashoffset={strokeDashoffset}
        fill="none"
        strokeLinecap="round"
      />
      <Text
        x={center}
        y={center + 20}
        textAnchor="middle"
        fontSize={56}
        fill={Colors.Blue700}
        fontWeight='bold'
      >
        {`${percentage}%`}
      </Text>
    </Svg>
  );
};