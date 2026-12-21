import React from 'react';
import {View} from 'react-native';
import {Button,Copy,Label,Tags,mono,row,usePalette} from './ui';

function Diagram({project}) {
  return <View accessible accessibilityLabel={'Conceptual flow: '+project.nodes.join(' to ')}
    style={{backgroundColor:project.color,height:155,padding:17,justifyContent:'space-between',overflow:'hidden'}}>
    <View style={{position:'absolute',width:185,height:185,borderRadius:94,borderWidth:1,borderColor:'#101B1825',right:-44,top:-105}}/>
    <View style={{position:'absolute',width:226,height:226,borderRadius:114,borderWidth:1,borderColor:'#101B1825',right:-64,top:-125}}/>
    <Label style={{color:'#25322C'}}>{project.domain.toUpperCase()}</Label>
    <View style={{...row,alignSelf:'center',width:'100%',maxWidth:400}}>
     {project.nodes.map((node,i)=><React.Fragment key={node}>{i>0&&<View style={{width:8,height:1,backgroundColor:'#364B40'}}/>}
       <View style={{flex:1,backgroundColor:i===1?'#17251E':'#FFFFFF66',borderColor:'#334A3D66',borderWidth:1,borderRadius:7,paddingVertical:11,alignItems:'center'}}>
         <Copy style={{fontFamily:mono,fontSize:12,fontWeight:'600',lineHeight:18,color:i===1?'#F4FAEF':'#18271F',textAlign:'center'}}>{node}</Copy>
       </View></React.Fragment>)}
    </View>
    <Copy style={{color:'#304138',fontSize:13,lineHeight:19}}>{project.visual}</Copy>
  </View>;
}
export default function ProjectCard({project,onOpen,width}) {
  const c=usePalette();
  return <View style={{width,minWidth:0,borderColor:c.line,borderWidth:1,borderRadius:16,backgroundColor:c.panel,overflow:'hidden'}}>
    <Diagram project={project}/>
    <View style={{padding:18,gap:12,flex:1}}>
      <Label>{project.category.toUpperCase()}</Label>
      <Copy accessibilityRole="header" style={{fontSize:22,lineHeight:27,letterSpacing:-.65,fontWeight:'700'}}>{project.title}</Copy>
      <Copy style={{color:c.muted,flex:1}}>{project.summary}</Copy>
      <Tags items={project.tags.slice(0,3)}/>
      <Button title={project.category==='Enterprise'?'Read case study':'Project details'} accessibilityLabel={'View '+project.title} onPress={onOpen} style={{marginTop:4,alignSelf:'flex-start'}}/>
    </View>
  </View>;
}
