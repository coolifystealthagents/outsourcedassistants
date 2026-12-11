import '../service-edits.css';
import { assistantBriefs } from '../assistant-briefs';
import {notFound} from 'next/navigation';
import {ServiceDetail} from '../../inner-pages';
import d from '../../refresh-data.json';
import {Header,Footer} from '../../components';
export function generateStaticParams(){return d.services.map(s=>({slug:s.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const s=d.services.find(x=>x.slug===slug);return s?{title:s.title,description:assistantBriefs[slug]?.description ?? s.description,alternates:{canonical:'/services/'+slug},openGraph:{images:[{url:s.image,alt:s.alt}]}}:{}}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const s=d.services.find(x=>x.slug===slug);if(!s)notFound();return <><Header/><main id="main-content"><ServiceDetail content={s}/><ScopeExample id={slug}/></main><Footer/></>}
import ScopeExample from "../ScopeExample";
