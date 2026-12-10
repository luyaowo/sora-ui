import * as React from 'react';

export interface SoraIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export type SoraIconComponent = React.ForwardRefExoticComponent<
  SoraIconProps & React.RefAttributes<SVGSVGElement>
>;

export function createIcon(
  displayName: string,
  viewBox: string,
  innerHtml: string
): SoraIconComponent {
  const Icon = React.forwardRef<SVGSVGElement, SoraIconProps>(
    ({ size = 24, color = 'currentColor', style, ...props }, ref) => (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox={viewBox}
        fill="none"
        style={{
          color,
          display: 'inline-block',
          flexShrink: 0,
          verticalAlign: 'middle',
          ...style,
        }}
        aria-hidden={props['aria-label'] ? undefined : true}
        {...props}
        dangerouslySetInnerHTML={{ __html: innerHtml }}
      />
    )
  );
  Icon.displayName = displayName;
  return Icon;
}
