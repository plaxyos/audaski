# iPhone projesinin ayarları: izin metinleri, arka planda konum, simge, açılış, gizlilik bildirimi
import plistlib,re,subprocess,os
A='ios/App/App/';p=A+'Info.plist';d=plistlib.load(open(p,'rb'))
d.update(CFBundleDevelopmentRegion='tr',CFBundleLocalizations=['tr'],ITSAppUsesNonExemptEncryption=False,UIBackgroundModes=['location'],UIStatusBarStyle='UIStatusBarStyleLightContent',UIViewControllerBasedStatusBarAppearance=False,UIRequiresFullScreen=True,LSApplicationCategoryType='public.app-category.sports',
 NSLocationWhenInUseUsageDescription='Kayışını kaydetmek, haritada yerini göstermek ve istersen yerini bir arkadaşına göndermek için kullanılır. Konumun telefonunda kalır.',
 NSLocationAlwaysAndWhenInUseUsageDescription='Sen "Kayışı kaydet" dediğinde, telefon kilitliyken de hızını ve mesafeni ölçmek için kullanılır. Kaydı bitirince durur.')
d['UISupportedInterfaceOrientations']=['UIInterfaceOrientationPortrait'];d.pop('UISupportedInterfaceOrientations~ipad',None);d['UIRequiredDeviceCapabilities']=['arm64']
plistlib.dump(d,open(p,'wb'))
P='ios/App/App.xcodeproj/project.pbxproj';s=open(P).read();s=s.replace('TARGETED_DEVICE_FAMILY = "1,2"','TARGETED_DEVICE_FAMILY = 1')
plistlib.dump({'NSPrivacyTracking':False,'NSPrivacyTrackingDomains':[],'NSPrivacyCollectedDataTypes':[],'NSPrivacyAccessedAPITypes':[{'NSPrivacyAccessedAPIType':'NSPrivacyAccessedAPICategoryUserDefaults','NSPrivacyAccessedAPITypeReasons':['CA92.1']},{'NSPrivacyAccessedAPIType':'NSPrivacyAccessedAPICategoryFileTimestamp','NSPrivacyAccessedAPITypeReasons':['C617.1']}]},open(A+'PrivacyInfo.xcprivacy','wb'))
if 'PrivacyInfo' not in s:
    m=re.search(r'(\t+)(\w{24}) /\* Assets\.xcassets in Resources \*/ = \{isa = PBXBuildFile; fileRef = (\w{24})',s);b,f='A0DA5C1A0000000000000001','A0DA5C1A0000000000000002'
    s=s.replace(m.group(0),f'{m.group(1)}{b} /* PrivacyInfo.xcprivacy in Resources */ = {{isa = PBXBuildFile; fileRef = {f} /* PrivacyInfo.xcprivacy */; }};\n'+m.group(0),1)
    l=re.search(r'\t+'+m.group(3)+r' /\* Assets\.xcassets \*/ = \{isa = PBXFileReference[^\n]*\n',s).group(0);s=s.replace(l,l+f'\t\t{f} /* PrivacyInfo.xcprivacy */ = {{isa = PBXFileReference; lastKnownFileType = text.xml; path = PrivacyInfo.xcprivacy; sourceTree = "<group>"; }};\n',1)
    s=s.replace(f'\t\t\t\t{m.group(3)} /* Assets.xcassets */,',f'\t\t\t\t{m.group(3)} /* Assets.xcassets */,\n\t\t\t\t{f} /* PrivacyInfo.xcprivacy */,',1)
    s=s.replace(f'\t\t\t\t{m.group(2)} /* Assets.xcassets in Resources */,',f'\t\t\t\t{m.group(2)} /* Assets.xcassets in Resources */,\n\t\t\t\t{b} /* PrivacyInfo.xcprivacy in Resources */,',1);assert s.count('PrivacyInfo')==6+2 or s.count(b)==2,s.count('PrivacyInfo')
open(P,'w').write(s)
# simge köşesiz ve saydamsız, açılış ekranı koyu zemin ve logo
g=open('/home/claude/gh/site/simge.svg').read().replace('rx="11"','rx="0"') if os.path.exists('/home/claude/gh/site/simge.svg') else None
if g:
    open('/tmp/s.svg','w').write(g);subprocess.check_call(['rsvg-convert','-w','1024','-h','1024','/tmp/s.svg','-o','/tmp/s.png']);subprocess.check_call(['convert','/tmp/s.png','-background','#c4460a','-alpha','remove','-alpha','off',A+'Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png'])
    r=open('/home/claude/gh/site/simge.svg').read();open('/tmp/l.svg','w').write(r);subprocess.check_call(['rsvg-convert','-w','420','-h','420','/tmp/l.svg','-o','/tmp/l.png'])
    for n in('','-1','-2'):subprocess.check_call(['convert','-size','2732x2732','xc:#1a1d20','/tmp/l.png','-gravity','center','-composite','-alpha','off','-define','png:color-type=2','-colors','64',A+f'Assets.xcassets/Splash.imageset/splash-2732x2732{n}.png'])
