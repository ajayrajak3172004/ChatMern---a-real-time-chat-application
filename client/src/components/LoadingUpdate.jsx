import React from 'react'

const LoadingUpdate = () => {
    return (
        <>
            <div className='absolute bg-black/50 backdrop-blur-2xl w-[90%] flex flex-col justify-center items-center h-[calc(100%-150px)]  xl:h-[calc(100%-110px)] overflow-y-scroll  py-6 scrollbar-hide'>

                {/* <h1>Loading...</h1> */}
                <img src='/loader2.gif' alt='loader' height={280} width={280}></img>

            </div>
        </>
    )
}

export default LoadingUpdate
