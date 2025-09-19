import { Text as RNText, TextProps } from 'react-native';
import { twMerge } from 'tailwind-merge';

type TypographyVariant =
  | 'title'
  | 'subtitle'
  | 'body'
  | 'caption'
  | 'button'
  | 'display'
  | 'caption-primary'
  | 'body-primary'
  | 'subtitle-primary';

// 중요 포인트 TextProps 내장 프러퍼티를 확장 추측컨데
// 내장 프러퍼티에 className은 없는 것으로 추측됨
interface TextComponentProps extends TextProps {
  className?: string;
  variant?: TypographyVariant;
}

// 레코드 타입 키 밸류 타입이다.
const variantStyles: Record<TypographyVariant, string> = {
  title: 'text-2xl font-bold',
  subtitle: 'text-xl font-semibold',
  'subtitle-primary': 'text-xl font-semibold text-primary',
  body: 'text-base',
  'body-primary': 'text-base text-primary',
  caption: 'text-sm font-medium',
  'caption-primary': 'text-sm text-primary font-medium',
  button: 'text-xl text-primary font-semibold text-white text-center',
  display: 'text-3x font-bold',
};

const Text = ({ variant = 'body', children, className, ...props }: TextComponentProps) => {
  const textStyle = twMerge('text-black', variantStyles[variant], className);
  return (
    <RNText className={textStyle} {...props}>
      {children}
    </RNText>
  );
};

export default Text;
