
import PropTypes from 'prop-types';
import Features from './Features/Features';

const Price_option = ({option}) => {
    const {name,price,features} = option
    return (
        <div className='flex flex-col bg-green-500 m-4 p-4 rounded-2xl text-yellow-200 text-center space-y-4'>
            <h1>
            <span className='text-7xl font-extrabold'>{price}</span>
            <span className='text-2xl'>/Mon</span>
            </h1>
            <h1 className='text-3xl'>{name}</h1>
        </div>
    );
};

export default Price_option;