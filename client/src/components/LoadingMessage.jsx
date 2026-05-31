import React from 'react'

const LoadingMessage = () => {
    return (
        <>
            <div className=' flex flex-col justify-center items-center h-[calc(100%-150px)]  xl:h-[calc(100%-120px)] overflow-y-scroll p-3 pb-6 scrollbar-hide'>

                {/* <h1>Loading...</h1> */}
                <img src='/loader2.gif' alt='loader' height={280} width={280}></img>


            </div>
        </>
    )
}

export default LoadingMessage
