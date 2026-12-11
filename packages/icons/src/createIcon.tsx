import * as React from 'react';

export interface ExoraIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export type ExoraIconComponent = React.ForwardRefExoticComponent<
  ExoraIconProps & React.RefAttributes<SVGSVGElement>
>;

export function createIcon(
  displayName: string,
  viewBox: string,
  innerHtml: string
): ExoraIconComponent {
  const Icon = React.forwardRef<SVGSVGElement, ExoraIconProps>(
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
