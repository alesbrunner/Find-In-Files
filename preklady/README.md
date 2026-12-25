# Překlady webu Find In Files

Každý jazyk je jeden soubor `<kód>.po`. `msgid` = anglický odstavec ze stránek `en-US/*.html`, `msgstr` = překlad.
Značky jako `<strong>`, `<br>`, `<a href="…">` musí v překladu zůstat. Řádek `#, fuzzy` = nejisté, web to nepoužije.
Po úpravě spusť `python3 tools/build_web.py build .` a výsledek nahraj (sestavené složky jazyků jsou v repozitáři).
Texty, které se nepřekládají (názvy, e-mail…), jsou v `neprekladat.txt`.
