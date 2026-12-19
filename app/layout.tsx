import './globals.css';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
export const metadata:Metadata={title:'CloudWise | Cloud Service & Cost Advisor',description:'Compare cloud service models, deployment choices and simulated monthly costs.'};
export default function RootLayout({children}:{children:ReactNode}){return <html lang="en"><body>{children}</body></html>}
