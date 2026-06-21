import React from 'react'
import ReactDOM from 'react-dom/client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { SuiClientProvider, WalletProvider } from '@mysten/dapp-kit'

import App from './App'

import '@mysten/dapp-kit/dist/index.css'

const queryClient = new QueryClient()

ReactDOM.createRoot(document.getElementById('root')!).render(

<QueryClientProvider client={queryClient}>

<SuiClientProvider
networks={{
testnet:{
url:"https://fullnode.testnet.sui.io:443"
}
}}

defaultNetwork="testnet"
>

<WalletProvider>

<App/>

</WalletProvider>

</SuiClientProvider>

</QueryClientProvider>

)