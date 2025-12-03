import React from 'react';

const Triangle = () => {
	const triangleStyle = {
		width: '0px',
		height: '0px',
		borderLeft: '150px solid transparent',
		borderRight: '150px solid transparent',
		borderBottom: '300px solid green',
	};

	return <div style={ triangleStyle }/>;
};

export default Triangle;
