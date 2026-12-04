package com.englishstep.app;

import android.app.Activity;
import android.os.Bundle;
import android.os.Build;
import android.graphics.Color;
import android.media.MediaPlayer;
import android.content.res.AssetFileDescriptor;
import android.view.View;
import android.speech.tts.TextToSpeech;
import android.speech.tts.Voice;
import android.webkit.*;
import android.widget.Toast;
import java.util.Locale;

/** Hosts the same offline learning interface as the desktop browser demo. */
public final class MainActivity extends Activity {
 private WebView web;
 private TextToSpeech tts;
 private boolean ready;
 private MediaPlayer player;
 private void stopPlayer(){if(player!=null){player.release();player=null;}}
 private void speakFallback(String word){if(!ready||tts==null||tts.speak(word,TextToSpeech.QUEUE_FLUSH,null,"englishstep")==TextToSpeech.ERROR)Toast.makeText(this,"Озвучивание недоступно",Toast.LENGTH_SHORT).show();}
 @Override public void onCreate(Bundle state) {
  super.onCreate(state);
  web = new WebView(this);
  web.setBackgroundColor(Color.parseColor("#F5F6FB"));
  WebSettings s=web.getSettings();
  s.setJavaScriptEnabled(true);
  s.setDomStorageEnabled(true);
  s.setAllowFileAccess(false);
  s.setAllowContentAccess(false);
  s.setAllowFileAccessFromFileURLs(false);
  s.setAllowUniversalAccessFromFileURLs(false);
  s.setBlockNetworkLoads(true);
  web.setWebViewClient(new WebViewClient(){
   @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r){ return true; }
   @Override public boolean shouldOverrideUrlLoading(WebView v,String url){ return true; }
  });
  web.addJavascriptInterface(new VoiceBridge(),"AndroidVoice");
  setContentView(web);
  tts=new TextToSpeech(this,status -> runOnUiThread(()->{
   if(tts!=null && status==TextToSpeech.SUCCESS){
    int result=tts.setLanguage(Locale.US);
    if(result>=TextToSpeech.LANG_AVAILABLE && (tts.getVoice()==null || tts.getVoice().isNetworkConnectionRequired()) && tts.getVoices()!=null){
     for(Voice voice:tts.getVoices()){
      if("en".equals(voice.getLocale().getLanguage()) && !voice.isNetworkConnectionRequired() && tts.setVoice(voice)==TextToSpeech.SUCCESS)break;
     }
    }
    ready=result>=TextToSpeech.LANG_AVAILABLE && tts.getVoice()!=null && !tts.getVoice().isNetworkConnectionRequired();
    tts.setSpeechRate(0.85f);
   }
  }));
  web.loadUrl("file:///android_asset/index.html");
 }
 private final class VoiceBridge {
  @JavascriptInterface public void theme(boolean dark) {
   runOnUiThread(()->{
    int color=Color.parseColor(dark?"#101726":"#F5F6FB");
    if(web!=null)web.setBackgroundColor(color);
    getWindow().setStatusBarColor(color);
    getWindow().setNavigationBarColor(Build.VERSION.SDK_INT>=26?color:Color.parseColor("#101726"));
    int flags=getWindow().getDecorView().getSystemUiVisibility();
    if(Build.VERSION.SDK_INT>=23)flags=dark?flags&~View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR:flags|View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
    if(Build.VERSION.SDK_INT>=26)flags=dark?flags&~View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR:flags|View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
    getWindow().getDecorView().setSystemUiVisibility(flags);
   });
  }
  @JavascriptInterface public void stopAudio(){runOnUiThread(()->{stopPlayer();if(tts!=null)tts.stop();});}
  @JavascriptInterface public void playAsset(String path,String word) {
   if(path==null||!path.matches("audio/(us|gb)/[0-9]{4}\\.wav")||word==null||word.length()>2500)return;
   runOnUiThread(()->{
    stopPlayer();if(tts!=null)tts.stop();
    try(AssetFileDescriptor afd=getAssets().openFd(path)){
     MediaPlayer p=new MediaPlayer();player=p;
     p.setDataSource(afd.getFileDescriptor(),afd.getStartOffset(),afd.getLength());
     p.setOnCompletionListener(m->{if(player==m)stopPlayer();});
     p.setOnErrorListener((m,w,e)->{if(player==m){stopPlayer();speakFallback(word);}return true;});
     p.setOnPreparedListener(m->{if(player==m)m.start();});
     p.prepareAsync();
    }catch(Exception e){stopPlayer();speakFallback(word);}
   });
  }
  @JavascriptInterface public void speak(String word) {
   if(word==null || word.length()>2500)return;
   runOnUiThread(()->{
    stopPlayer();speakFallback(word);
   });
  }
 }
 @Override public void onBackPressed(){web.evaluateJavascript("window.englishStepBack ? window.englishStepBack() : false",r->{if("false".equals(r))super.onBackPressed();});}
 @Override protected void onStop(){stopPlayer();if(tts!=null)tts.stop();super.onStop();}
 @Override protected void onDestroy(){
  stopPlayer();
  if(tts!=null){tts.stop();tts.shutdown();tts=null;}
  if(web!=null){web.removeJavascriptInterface("AndroidVoice");web.destroy();}
  super.onDestroy();
 }
}
