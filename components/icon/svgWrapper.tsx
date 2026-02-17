import React from 'react';
import InlineSVG from 'react-inlinesvg';

interface SvgWrapperProps {
	$type?: string;
	className?: string;
	role?: string;
	src: string;
	uniquifyids?: boolean;
	[key: string]: any;
}

const SvgWrapper: React.FC<SvgWrapperProps> = ({ className, src, role, uniquifyids, ...rest }) => {
	const { preprocessor, ...cleanProps } = rest;
	return React.createElement(InlineSVG as React.FC<any>, {
		src,
		role,
		uniquifyids: uniquifyids !== undefined ? String(uniquifyids) : undefined,
		className,
		...cleanProps
	});
};

export default SvgWrapper;
