'use client';

import StoreProvider from "@/state/redux";
import {Authenticator} from '@aws-amplify/ui-react'
import Auth from "./(auth)/authProvider";

const Providers = ({children}: {children: React.ReactNode}) => {
    return(
        <StoreProvider>
            {/*Authenticator.provider needs to be there because it is react context and is hydrating user in auth*/}
            <Authenticator.Provider> 
                <Auth>
                    {children}
                </Auth>
            </Authenticator.Provider>
        </StoreProvider>
    );
};

export default Providers;