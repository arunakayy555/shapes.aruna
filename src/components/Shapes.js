import React from 'react';
import Square from './square';
import Circle from './Circle';
import Triangle from './Triangle';

const Shapes = () => {
	const containerStyle = {
		display: 'flex',
		gap: '30px',
		justifyContent: 'center',
		alignItems: 'center',
		marginTop: '40px',
	};

	return (
		<div style={ containerStyle }>
			<Square/>
			<Circle/>
			<Triangle/>
		</div>
	);
};

export default Shapes;
