import React, {createContext,useContext} from 'react';
import {Platform, Pressable, Text, View} from 'react-native';

export const dark = {bg:'#10151B',panel:'#192027',raised:'#202A33',text:'#F2F5EF',muted:'#B0BBC2',line:'#35414A',accent:'#D3F79E',onAccent:'#192713'};
export const light = {bg:'#F5F7F2',panel:'#FFFFFF',raised:'#E9EFE6',text:'#18231F',muted:'#4F625A',line:'#CDD7CE',accent:'#375D28',onAccent:'#FFFFFF'};
export const Theme = createContext(dark);
export const usePalette = () => useContext(Theme);
export const mono = Platform.select({ios:'Menlo',android:'monospace',web:'ui-monospace, SFMono-Regular, Consolas, monospace'});
export const row = {flexDirection:'row',alignItems:'center'};
export function Copy({children,style,...props}) {
  const c = usePalette();
  return <Text {...props} style={[{fontSize:16,lineHeight:25,color:c.text},style]}>{children}</Text>;
}
export function Label({children,style}) {
  const c = usePalette();
  return <Copy style={[{fontFamily:mono,fontSize:12,lineHeight:18,letterSpacing:1.1,color:c.muted,fontWeight:'600'},style]}>{children}</Copy>;
}
export function Button({title,onPress,variant='outline',selected,style,accessibilityLabel}) {
  const c = usePalette();
  const solid = variant === 'primary' || selected;
  const plain = variant === 'plain';
  return <Pressable accessibilityRole="button" accessibilityLabel={accessibilityLabel || title}
    accessibilityState={selected === undefined ? undefined : {selected}} onPress={onPress}
    style={({pressed,hovered})=>[{minHeight:44,paddingHorizontal:plain?8:15,paddingVertical:10,
      justifyContent:'center',alignItems:'center',borderRadius:9,borderWidth:plain?0:1,
      borderColor:solid?c.accent:hovered?c.accent:c.line,backgroundColor:solid?c.accent:plain?'transparent':c.panel,
      opacity:pressed?.74:1},style]}>
    <Copy style={{color:solid?c.onAccent:c.text,fontSize:14,lineHeight:20,fontWeight:'650',textAlign:'center'}}>{title}</Copy>
  </Pressable>;
}
export function Tags({items}) {
  const c=usePalette();
  return <View style={{flexDirection:'row',flexWrap:'wrap',gap:6}}>{items.map(item=><View key={item}
    style={{backgroundColor:c.raised,borderRadius:5,paddingHorizontal:9,paddingVertical:4}}>
    <Copy style={{fontFamily:mono,fontSize:12,lineHeight:18,color:c.muted}}>{item}</Copy></View>)}</View>;
}
export function Heading({children,compact=false}) {
  return <Copy accessibilityRole="header" style={{fontWeight:'750',fontSize:compact?30:40,lineHeight:compact?36:47,letterSpacing:-1.8}}>{children}</Copy>;
}
