var tablink= document.getElementsByClassName("tab-links");
        var tabcontents= document.getElementsByClassName("tab-contents");

        function opentab(tabname, event){
            Array.from(tablinks).forEach(tablink=>{
                tablink.classlist.remove("active-link");
            });
            Array.from(tabcontents).forEach(tabcontent=>{
                tabcontent.classlist.remove("active-tab");
            });
            event.currentTarget.classlist.add("active-link");
            document.getElementById(tabname).classList.add("active-tab");
        }