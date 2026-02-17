import React from 'react';
import type { Props } from 'react-inlinesvg';
import DOMPurify from 'dompurify';
import { StyledIcon } from './icon.style';

export interface IconProps extends Omit<Props, 'src'>, React.AriaAttributes {
	ariaLabel?: string;
	dataTestId?: string;
	sanityCheck?: boolean;
	path: string;
	size?: number;
	strokeColor?: string;
	strokeWidth?: number;
}

const Icon = ({
	path,
	size,
	strokeColor,
	strokeWidth,
	ariaLabel,
	sanityCheck = false,
	dataTestId,
	...rest
}: IconProps) => {
	const a11yProps = ariaLabel ? { 'aria-label': ariaLabel } : { 'aria-hidden': true };
	const preprocessor = sanityCheck ? (code: string) => DOMPurify.sanitize(code) : undefined;

	return (
		<StyledIcon
			{...rest}
			data-testid={dataTestId || 'icon'}
			role={ariaLabel ? 'img' : undefined}
			src={path}
			$size={size}
			$strokeColor={strokeColor}
			$strokeWidth={strokeWidth}
			preprocessor={preprocessor}
			{...a11yProps}
		/>
	);
};

export default Icon;
