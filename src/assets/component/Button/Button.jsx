function Button(props){
    return(
        <button className="px-4 py-2 bg-blue-500 border-blue-700 text-white hover:bg-blue-700 hover:border-blue-900 rounded-md transition-all">{props.text}</button>
    );
}


export default Button;