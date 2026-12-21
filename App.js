import React,{useEffect,useRef,useState} from 'react';
import {AccessibilityInfo,Animated,Image,Linking,Modal,Platform,Pressable,ScrollView,Share,TextInput,
  View,useColorScheme,useWindowDimensions} from 'react-native';
import {SafeAreaProvider,SafeAreaView} from 'react-native-safe-area-context';
import {StatusBar} from 'expo-status-bar';
import profile from './src/portfolio.json';
import {careerMetric,deviceLayout,filterProjects,roleDate} from './src/model.mjs';
import useCalendar from './src/useCalendar';
import ProjectCard from './src/ProjectCard';
import {Button,Copy,Heading,Label,Tags,Theme,dark,light,mono,row,usePalette} from './src/ui';

const sections=['Overview','Work','Experience','Skills','Profile'];
const categories=['All',...new Set(profile.projects.map(project=>project.category))];
const portrait=require('./assets/krishna.jpg');
const gap=16;

function useIntroMotion() {
  const value=useRef(new Animated.Value(1)).current;
  useEffect(()=>{
    let active=true,animation;
    AccessibilityInfo.isReduceMotionEnabled().then(reduced=>{
      if (!active||reduced) return;
      value.setValue(0);
      animation=Animated.timing(value,{toValue:1,duration:400,useNativeDriver:Platform.OS!=='web'});
      animation.start();
    }).catch(()=>{});
    return ()=>{active=false;animation?.stop();};
  },[value]);
  return value;
}
function Portfolio() {
  const c=usePalette();
  const {width,fontScale}=useWindowDimensions();
  const layout=deviceLayout(width/Math.max(1,fontScale/1.25));
  const phone=layout==='phone',desktop=layout==='desktop';
  const gutter=phone?18:layout==='tablet'?30:54;
  const contentWidth=Math.max(0,Math.min(1240,width-2*gutter));
  const cardColumns=desktop?3:phone?1:2;
  const date=useCalendar();
  const career=careerMetric(profile.roles,date);
  const experience=career.short;
  const highlights=[career,...profile.metrics];
  const scroll=useRef(null),positions=useRef({});
  const [current,setCurrent]=useState('Overview');
  const [category,setCategory]=useState('All'),[search,setSearch]=useState('');
  const [skill,setSkill]=useState(profile.skills[0].name);
  const [openRole,setOpenRole]=useState(profile.roles[0].company);
  const [sheet,setSheet]=useState(null),[notice,setNotice]=useState('');
  const [measuredWork,setMeasuredWork]=useState(null);
  const motion=useIntroMotion();
  const filtered=filterProjects(profile.projects,category,search);
  const actualWidth=Math.min(contentWidth,measuredWork??contentWidth);
  const cardWidth=cardColumns===1?'100%':Math.floor((actualWidth-gap*(cardColumns-1))/cardColumns);
  function navigate(name) {
    scroll.current?.scrollTo({y:Math.max(0,(positions.current[name]??0)-14),animated:false});
    setCurrent(name);
  }
  function onScroll(event) {
    const {contentOffset,layoutMeasurement,contentSize}=event.nativeEvent;
    const top=contentOffset.y;
    let next='Overview';
    for(const name of sections) if(positions.current[name]!==undefined&&positions.current[name]<=top+55) next=name;
    if(top>0&&top+layoutMeasurement.height>=contentSize.height-4) next='Profile';
    setCurrent(next);
  }
  function sectionProps(name) {return {onLayout:event=>{positions.current[name]=event.nativeEvent.layout.y;},style:{width:'100%',paddingVertical:phone?32:46,borderTopWidth:name==='Overview'?0:1,borderTopColor:c.line,gap:21}};}
  async function openLink(url) {
    try {await Linking.openURL(url);} catch {setNotice('Unable to open '+url);}
  }
  function showSheet(value){setNotice('');setSheet(value);}
  const summaryText=[profile.name+' | '+profile.role,profile.location,experience+' of engineering experience',
    profile.intro,profile.about,...profile.metrics.map(metric=>metric.value+' '+metric.label.toLowerCase()),
    'Availability: '+profile.availability,'Email: '+profile.email,'Phone: '+profile.phone,profile.linkedin,profile.github].join('\n');
  async function shareSummary(){
    try {
      if(Platform.OS==='web'){
        if(navigator.share) await navigator.share({title:profile.name,text:summaryText});
        else {await navigator.clipboard.writeText(summaryText);setNotice('Career summary copied.');}
      }else await Share.share({message:summaryText});
    }catch(error){if(error?.name!=='AbortError')setNotice('Sharing is unavailable here. You can select and copy the summary.');}
  }
  const nav=<View style={{...row,gap:phone?1:6,justifyContent:phone?'space-between':'center',flexWrap:'wrap'}}>
    {sections.map(name=><Pressable key={name} onPress={()=>navigate(name)} accessibilityRole="button"
      accessibilityState={{selected:current===name}} style={({pressed})=>({minHeight:44,justifyContent:'center',
        borderBottomWidth:2,borderBottomColor:current===name?c.accent:'transparent',paddingHorizontal:phone?3:10,opacity:pressed?.65:1})}>
      <Copy style={{fontSize:phone?13:14,fontWeight:current===name?'700':'500',color:current===name?c.accent:c.muted}}>{name}</Copy></Pressable>)}</View>;

  return <SafeAreaView style={{flex:1,backgroundColor:c.bg}}>
    <View style={{backgroundColor:c.bg,borderBottomWidth:1,borderColor:c.line,paddingHorizontal:gutter}}>
      <View style={{width:'100%',maxWidth:1240,alignSelf:'center'}}>
        <View style={{...row,justifyContent:'space-between',minHeight:phone?55:70,gap:10}}>
          <Pressable onPress={()=>navigate('Overview')} accessibilityRole="button" accessibilityLabel="Krishna Yadav, overview"
            style={{...row,gap:10,minHeight:44}}>
            <View style={{backgroundColor:c.accent,width:34,height:34,borderRadius:8,alignItems:'center',justifyContent:'center'}}>
              <Copy style={{fontWeight:'800',color:c.onAccent,fontFamily:mono,letterSpacing:-2}}>ky.</Copy>
            </View>
            <Copy style={{fontWeight:'700',fontSize:16}}>Krishna Yadav</Copy>
          </Pressable>
          {!phone&&nav}
        </View>
        {phone&&nav}
      </View>
    </View>
    <ScrollView ref={scroll} onScroll={onScroll} scrollEventThrottle={32} keyboardShouldPersistTaps="handled"
      contentContainerStyle={{alignItems:'center',paddingHorizontal:gutter}}>
      <View style={{width:'100%',maxWidth:1240,alignSelf:'center'}}>
        <View {...sectionProps('Overview')}>
          <Animated.View style={{flexDirection:phone?'column':'row',gap:phone?24:30,alignItems:'stretch',opacity:motion}}>
            <View style={{flex:phone?undefined:1.15,minWidth:0,justifyContent:'center',gap:17,paddingVertical:phone?4:18}}>
              <View style={{alignSelf:'flex-start',borderWidth:1,borderColor:c.accent,borderRadius:999,paddingHorizontal:12,paddingVertical:7,backgroundColor:c.panel}}>
                <Copy style={{fontFamily:mono,fontSize:12,fontWeight:'700',color:c.accent}}>AI-ASSISTED ENGINEERING</Copy>
              </View>
              <Label style={{color:c.accent}}>{profile.role.toUpperCase()}</Label>
              <Copy accessibilityRole="header" style={{fontSize:desktop?88:phone?57:56,lineHeight:desktop?89:61,
                fontWeight:'800',letterSpacing:desktop?-5:-3}}>{profile.name.split(' ')[0]}{'\n'}{profile.name.split(' ').slice(1).join(' ')}<Copy style={{fontSize:desktop?88:57,lineHeight:desktop?89:61,color:c.accent,fontWeight:'800'}}>.</Copy></Copy>
              <Copy style={{maxWidth:555,color:c.muted,fontSize:phone?17:19,lineHeight:phone?26:30}}>{profile.intro}</Copy>
              <View style={{...row,gap:10,flexWrap:'wrap',marginTop:3}}>
                <Button title="Explore my work" variant="primary" onPress={()=>navigate('Work')}/>
                <Button title="Recruiter summary" onPress={()=>showSheet({type:'summary'})}/>
              </View>
            </View>
            <View style={{flex:phone?undefined:.85,minWidth:0,alignSelf:'center',width:phone?'100%':undefined,
              borderColor:c.accent,borderWidth:1,borderRadius:24,overflow:'hidden',backgroundColor:c.panel,
              shadowColor:'#000',shadowOpacity:.14,shadowRadius:20,shadowOffset:{width:0,height:12}}}>
              <View style={{position:'absolute',zIndex:2,top:14,left:14,backgroundColor:c.accent,borderRadius:999,paddingHorizontal:10,paddingVertical:5}}>
                <Copy style={{fontFamily:mono,fontSize:11,fontWeight:'800',color:c.onAccent}}>KY / ENGINEERING</Copy>
              </View>
              <Image source={portrait} accessibilityLabel={'Professional portrait of '+profile.name}
                resizeMode="cover" style={{width:'100%',aspectRatio:phone?1.32:1.42}}/>
              <View style={{...row,gap:10,paddingHorizontal:17,paddingVertical:11,backgroundColor:c.panel}}>
                <View style={{width:24,height:2,backgroundColor:c.accent}}/>
                <Copy style={{fontFamily:mono,fontSize:13,lineHeight:20,color:c.text}}>{profile.location}</Copy>
              </View>
            </View>
          </Animated.View>
          <View style={{flexDirection:phone?'column':'row',backgroundColor:c.panel,borderWidth:1,borderColor:c.line,borderRadius:15,overflow:'hidden'}}>
            {highlights.map((metric,i)=><View key={metric.label} style={{flex:phone?undefined:1,flexDirection:phone?'row':'column',
              alignItems:phone?'center':'flex-start',gap:phone?16:6,padding:phone?15:22,
              borderLeftWidth:!phone&&i>0?1:0,borderTopWidth:phone&&i>0?1:0,borderColor:c.line}}>
              <Copy style={{fontWeight:'750',fontSize:phone?32:42,lineHeight:phone?37:48,letterSpacing:-2,color:c.accent,minWidth:phone?90:0}}>{metric.value}</Copy>
              <View style={{flexShrink:1}}><Copy style={{fontSize:15,fontWeight:'650',lineHeight:22}}>{metric.label}</Copy>
                <Copy style={{fontSize:13,lineHeight:20,color:c.muted}}>{metric.context}</Copy></View>
            </View>)}
          </View>
        </View>
        <View {...sectionProps('Work')}>
          <View style={{gap:6}}><Heading compact={phone}>Selected work</Heading>
            <Copy style={{color:c.muted}}>Explore enterprise systems and independently built applications across different domains and technologies.</Copy></View>
          <View style={{flexDirection:phone?'column':'row',alignItems:phone?'stretch':'center',justifyContent:'space-between',gap:12,flexWrap:'wrap'}}>
            <View style={{...row,gap:7,flexWrap:'wrap'}}>{categories.map(item=><Button key={item} title={item}
              selected={category===item} onPress={()=>setCategory(item)}/>)}</View>
            <TextInput accessibilityLabel="Search projects by name, technology or domain" value={search} onChangeText={setSearch}
              placeholder="Search projects or technology" placeholderTextColor={c.muted} autoCapitalize="none" autoCorrect={false}
              style={{backgroundColor:c.panel,borderWidth:1,borderColor:c.line,borderRadius:9,color:c.text,paddingHorizontal:13,paddingVertical:10,minHeight:44,fontSize:15,minWidth:phone?0:245}}/>
          </View>
          <View onLayout={event=>setMeasuredWork(event.nativeEvent.layout.width)} style={{flexDirection:'row',flexWrap:'wrap',gap}}>
            {filtered.map(project=><ProjectCard key={project.id} project={project} width={cardWidth} onOpen={()=>showSheet({type:'project',project})}/>)}
            {!filtered.length&&<View style={{gap:14,padding:12}}><Copy>No projects match this search.</Copy><Button title="Clear filters" onPress={()=>{setSearch('');setCategory('All');}}/></View>}
          </View>
        </View>
        <View {...sectionProps('Experience')}>
          <Heading compact={phone}>Experience</Heading>
          <View>{profile.roles.map(role=>{
            const expanded=openRole===role.company;
            return <View key={role.company} style={{borderTopWidth:1,borderColor:c.line,paddingVertical:7}}>
              <Pressable accessibilityRole="button" accessibilityLabel={role.company+', '+role.title} accessibilityState={{expanded}}
                onPress={()=>setOpenRole(expanded?null:role.company)} style={{paddingVertical:13,flexDirection:phone?'column':'row',gap:phone?6:20}}>
                <Label style={{width:phone?'100%':178,color:c.muted}}>{roleDate(role.start)} – {roleDate(role.end)}</Label>
                <View style={{...row,flex:1,justifyContent:'space-between',gap:10}}><View style={{flex:1}}>
                  <Copy style={{fontSize:phone?19:22,lineHeight:28,fontWeight:'700',letterSpacing:-.55,color:expanded?c.accent:c.text}}>{role.company}</Copy>
                  <Copy style={{color:c.muted,fontSize:14,lineHeight:22}}>{role.title}</Copy>
                </View><Copy style={{color:c.accent,fontSize:22}}>{expanded?'−':'+'}</Copy></View>
              </Pressable>
              {expanded&&<View style={{marginLeft:phone?0:198,paddingBottom:15,gap:12,maxWidth:800}}><Copy style={{color:c.muted}}>{role.detail}</Copy><Tags items={role.tags}/></View>}
            </View>;
          })}</View>
        </View>
        <View {...sectionProps('Skills')}>
          <Heading compact={phone}>Technical stack</Heading>
          <View style={{...row,gap:7,flexWrap:'wrap'}}>{profile.skills.map(group=><Button key={group.name} title={group.name} selected={group.name===skill} onPress={()=>setSkill(group.name)}/>)}</View>
          <View style={{flexDirection:'row',flexWrap:'wrap',gap:10,backgroundColor:c.panel,padding:17,borderWidth:1,borderColor:c.line,borderRadius:12}}>
            {profile.skills.find(group=>group.name===skill).items.map(item=><View key={item} style={{paddingHorizontal:14,paddingVertical:9,backgroundColor:c.raised,borderRadius:7}}>
              <Copy style={{fontFamily:mono,fontSize:14}}>{item}</Copy></View>)}
          </View>
        </View>
        <View {...sectionProps('Profile')}>
          <View style={{flexDirection:phone?'column':'row',gap:24}}>
            <View style={{flex:1,gap:15}}><Heading compact={phone}>Profile</Heading><Copy style={{color:c.muted,maxWidth:610}}>{profile.about}</Copy>
              <View style={{alignSelf:'flex-start',borderWidth:1,borderColor:c.accent,borderRadius:999,paddingHorizontal:12,paddingVertical:7,backgroundColor:c.bg}}><Copy style={{fontFamily:mono,fontSize:12,fontWeight:'700',color:c.accent}}>OPEN TO SENIOR ENGINEERING ROLES</Copy></View>
              <View style={{...row,flexWrap:'wrap',gap:8}}><Button title="Email" variant="primary" onPress={()=>openLink('mailto:'+profile.email)}/>
                <Button title="LinkedIn" onPress={()=>openLink(profile.linkedin)}/>
                <Button title="GitHub" onPress={()=>openLink(profile.github)}/>
                <Button title="Download résumé" onPress={()=>openLink(profile.resume)}/></View></View>
            <View style={{flex:1,backgroundColor:c.panel,padding:21,gap:15,borderColor:c.line,borderWidth:1,borderRadius:14}}>
              <Label>EDUCATION</Label>{profile.education.map(item=><View key={item.name}><Copy style={{fontWeight:'700'}}>{item.name}</Copy>
                <Copy style={{color:c.muted,fontSize:14,lineHeight:22}}>{item.school} · {item.date}</Copy></View>)}
              <Button title="Professional development" onPress={()=>showSheet({type:'courses'})}/></View>
          </View>
          {!!notice&&!sheet&&<Copy accessibilityLiveRegion="polite">{notice}</Copy>}
        </View>
        <View style={{...row,flexWrap:'wrap',justifyContent:'space-between',paddingVertical:19,borderTopWidth:1,borderColor:c.line}}>
          <Copy style={{color:c.muted,fontFamily:mono,fontSize:13}}>© {date.getFullYear()} {profile.name}</Copy>
          <Button title="Back to top" variant="plain" onPress={()=>navigate('Overview')}/>
        </View>
      </View>
    </ScrollView>
    <Modal visible={Boolean(sheet)} animationType="none" transparent onRequestClose={()=>setSheet(null)}>
      <View style={{flex:1,backgroundColor:'#061008B8',justifyContent:'center',alignItems:'center',padding:phone?14:30}}>
        <View accessibilityViewIsModal style={{maxHeight:'88%',width:'100%',maxWidth:660,backgroundColor:c.panel,borderRadius:18,borderWidth:1,borderColor:c.line,overflow:'hidden'}}>
          <View style={{...row,justifyContent:'space-between',gap:12,paddingHorizontal:19,paddingVertical:8,borderBottomWidth:1,borderColor:c.line}}>
            <Label>{sheet?.type==='project'?sheet.project.domain.toUpperCase():sheet?.type==='courses'?'LEARNING':'CAREER PROFILE'}</Label>
            <Button title="Close" variant="plain" onPress={()=>setSheet(null)}/></View>
          <ScrollView contentContainerStyle={{padding:phone?18:25,gap:15}}>
            {sheet?.type==='project'&&<><Heading compact>{sheet.project.title}</Heading><Copy>{sheet.project.summary}</Copy>
              {sheet.project.challenge&&<Detail title="Challenge" text={sheet.project.challenge}/>}
              <Detail title="My contribution" text={sheet.project.approach}/>
              {sheet.project.outcome&&<Detail title="Outcome" text={sheet.project.outcome}/>}
              <Tags items={sheet.project.tags}/><View style={{...row,gap:10,flexWrap:'wrap'}}>
                {sheet.project.demo&&<Button title="Open live demo" variant="primary" onPress={()=>openLink(sheet.project.demo)}/>}
                {sheet.project.repo&&<Button title="Source code" onPress={()=>openLink(sheet.project.repo)}/>}</View></>}
            {sheet?.type==='summary'&&<><Heading compact>{profile.name}</Heading><Copy selectable>{profile.role} · {experience} · {profile.location}</Copy>
              <Copy selectable>{profile.intro}</Copy>
              <Detail title="Profile" text={profile.about}/>
              <Detail title="Selected achievements" text={profile.metrics.map(m=>m.value+' '+m.label.toLowerCase()+' · '+m.context).join('\n')}/>
              <Detail title="Career history" text={profile.roles.map(r=>r.company+' · '+roleDate(r.start)+' – '+roleDate(r.end)).join('\n')}/>
              <Copy selectable style={{color:c.muted}}>{profile.email}{'\n'}{profile.phone}{'\n'}{profile.linkedin}{'\n'}{profile.github}</Copy>
              <Detail title="Availability" text={profile.availability}/>
              <View style={{...row,gap:9,flexWrap:'wrap'}}><Button title={Platform.OS==='web'?'Share or copy summary':'Share summary'} variant="primary" onPress={shareSummary}/>
                {Platform.OS==='web'&&<><Button title="Download résumé" onPress={()=>openLink(profile.resume)}/><Button title="Printable profile" onPress={()=>openLink(new URL('./profile.html',window.location.href).href)}/></>}</View></>}
            {sheet?.type==='courses'&&<><Heading compact>Professional development</Heading>{profile.courses.map(course=><Detail key={course.name} title={course.name} text={course.issuer+' · '+course.year}/>)}</>}
            {!!notice&&<Copy accessibilityLiveRegion="polite" style={{color:c.accent}}>{notice}</Copy>}
          </ScrollView>
        </View>
      </View>
    </Modal>
  </SafeAreaView>;
}

function Detail({title,text}) {
  const c=usePalette();
  return <View style={{gap:5}}><Label>{title.toUpperCase()}</Label><Copy selectable style={{color:c.muted,maxWidth:760}}>{text}</Copy></View>;
}

export default function App() {
  const scheme=useColorScheme();
  return <SafeAreaProvider><Theme value={scheme==='dark'?dark:light}><StatusBar style="auto"/><Portfolio/></Theme></SafeAreaProvider>;
}
