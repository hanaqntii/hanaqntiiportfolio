"use client";

import React from 'react'
import ProjectCard from '../ProjectCard'
import {Topwork} from "@/app/data/projects";
import Icon from "../Icon";

export default function ProjectsGrid (){
  return (
            <section className="space-y-2  ">
              <div className='flex'>
                <h3 className="font-semibold text-xl ">Top Work  <Icon name="more_vert" className="text-neutral-900 align-middle "/> </h3></div>
              
              <div className="grid md:grid-cols-2  gap-6">
               {Topwork.map(p => <ProjectCard key={p.title} {...p}/>)}
        </div>
            </section>
  
  )
}
