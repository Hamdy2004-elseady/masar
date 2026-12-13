/* ==========================================================================
   Masar — content data
   --------------------------------------------------------------------------
   Every node of the roadmap lives in this file. The app reads it and renders
   the map, the node pages, the labs and the checklists.

   To add a node: push a new object into MASAR.stages.
   Required fields: id, n, title, gap, learn, checks.
   Optional: videos, reading, labs, cert.

   Every text field is bilingual: { ar: "...", en: "..." }.
   Links were checked on 13 Dec 2026.
   ========================================================================== */

window.MASAR = {
  updated: '2026-12-13',

  /* Things already in progress — shown on the home page. */
  have: [
    { t: { ar: 'TechBiz — مسار SOC', en: 'TechBiz — SOC track' }, d: { ar: '١٨ تاسك، يبدأ ١٥ ديسمبر. كمّله.', en: '18 tasks, starts 15 Dec. Finish it.' } },
    { t: { ar: 'El-Tanany — Windows Server 2022', en: 'El-Tanany — Windows Server 2022' }, d: { ar: 'انت في الدروس ١١–١٢. المطلوب ١١–٢٤ و٣٨–٤٤.', en: 'You are at lessons 11–12. Target: 11–24 and 38–44.' } },
    { t: { ar: 'Alison — ITIL 4', en: 'Alison — ITIL 4' }, d: { ar: 'مسجل وجوه الكورس. أول بند في العقدة الأولى.', en: 'Enrolled, inside the course. First item of node 1.' } },
    { t: { ar: 'ServiceNow — نسخة شخصية', en: 'ServiceNow — personal instance' }, d: { ar: 'النسخة شغالة. التذاكر بتتعمل عليها.', en: 'The instance is live. Tickets get made there.' } },
    { t: { ar: 'CyberDefenders', en: 'CyberDefenders' }, d: { ar: 'حساب جاهز، الدخول بكود على الإيميل.', en: 'Account ready, sign-in is a code by email.' } },
    { t: { ar: 'Fortinet NSE 1–3', en: 'Fortinet NSE 1–3' }, d: { ar: 'جاري. NSE 3 بامتحان أونلاين مجاني.', en: 'In progress. NSE 3 is a free online exam.' } },
    { t: { ar: 'Cisco NetAcad — ٧ كورسات', en: 'Cisco NetAcad — 7 courses' }, d: { ar: 'سيب Endpoint Security وNetwork Defense وCyber Threat Management. الباقي في قايمة التشييل.', en: 'Keep Endpoint Security, Network Defense and Cyber Threat Management. The rest is in the skip list.' } },
    { t: { ar: 'HCIA', en: 'HCIA' }, d: { ar: 'شهادة معاك. ولا إعلان من ٥١ طلبها، فخليها في الـCV وخلاص.', en: 'You hold it. None of the 51 ads asked for it. Keep it on the CV and move on.' } }
  ],

  /* Low value for this market — shown at the end of the home page. */
  skip: [
    { ar: 'Introduction to Cybersecurity وNetworking Basics وNetworking Devices — تحت مستواك بعد CCNA.', en: 'Introduction to Cybersecurity, Networking Basics, Networking Devices — below your level after CCNA.' },
    { ar: 'OpenLearn — صفر قيمة في السوق المصري.', en: 'OpenLearn — zero value in the Egyptian market.' },
    { ar: 'AWS Security Fundamentals وAWS Network Infrastructure — أجّلهم. AWS ظهر في ٥ إعلانات بس من ٥١.', en: 'AWS Security Fundamentals and AWS Network Infrastructure — defer. AWS appeared in 5 of 51 ads.' },
    { ar: 'AttackIQ وOPSWAT — ولا إعلان واحد من ٥١ طلبهم.', en: 'AttackIQ and OPSWAT — not one of the 51 ads asked for them.' },
    { ar: 'TechBiz مسار CCNA — انت خدت CCNA خلاص.', en: 'The TechBiz CCNA track — you already did CCNA.' },
    { ar: 'Wireshark ٢٥ دقيقة يوميًا — نزّله ١٠ دقايق. تحليل الباكيتس جه في ٣ إعلانات بس.', en: 'Wireshark 25 minutes a day — cut it to 10. Packet analysis appeared in 3 ads.' }
  ],

  stages: [
    /* ---------------------------------------------------------------- 1 */
    {
      id: 'itsm', n: 1,
      gap: { ar: 'في ٢٣ إعلان من ٥١ · ابدأ بيها', en: 'in 23 of 51 ads · start here' },
      title: { ar: 'التذاكر و ITSM', en: 'Tickets & ITSM' },
      learn: { ar: 'إزاي التذكرة بتمشي من أول ما المستخدم بيكلمك لحد ما تقفلها: النوع (incident أو service request أو change)، الأولوية، مين بياخدها، والحل المكتوب.', en: 'How a ticket travels from the user message to closure: type (incident, service request, change), priority, assignment, and the written resolution.' },
      videos: [
        { text: 'Foundations of ITIL 4 — Alison', href: 'https://alison.com/course/foundations-of-itil-4-for-service-management', note: { ar: '٤ ساعات، كورس بموديولات وامتحان. مجاني.', en: '4 hours, modular course with an assessment. Free.' } }
      ],
      reading: [
        { text: 'ServiceNow — Incident management docs', href: 'https://www.servicenow.com/docs/', note: { ar: 'اقرا بس صفحة incident lifecycle. مش لازم تقرا المنصة كلها.', en: 'Read only the incident lifecycle page. You do not need the whole platform.' } }
      ],
      labs: [
        {
          kind: 'own',
          title: { ar: 'لاب ١ — تذكرتين حقيقيتين على نسختك', en: 'Lab 1 — two real tickets on your instance' },
          goal: { ar: 'تعمل تذكرتين من الأول للآخر على ServiceNow، وتقفلهم بحل مكتوب.', en: 'Open two tickets end to end in ServiceNow and close them with a written resolution.' },
          steps: [
            { ar: 'ادخل على نسختك، وروح لـ Incident ثم Create New.', en: 'Sign in to your instance and go to Incident → Create New.' },
            { ar: 'التذكرة الأولى: «User cannot access shared folder». اكتب وصف من سطرين: مين المستخدم، وإيه اللي بيحصل.', en: 'Ticket one: "User cannot access shared folder". Two-line description: who, and what happens.' },
            { ar: 'حدد Priority (مثال: 3 - Moderate) وAssignment group (Service Desk).', en: 'Set Priority (say 3 - Moderate) and Assignment group (Service Desk).' },
            { ar: 'حط work note: «Checked share permissions — user not in the group».', en: 'Add a work note: "Checked share permissions — user not in the group".' },
            { ar: 'غيّر الحالة لـ Resolved، واكتب Resolution: إيه اللي عملته بالظبط.', en: 'Move it to Resolved and write the Resolution: what you actually did.' },
            { ar: 'كرر نفس الخطوات للتذكرة التانية: «Outlook not syncing».', en: 'Repeat for ticket two: "Outlook not syncing".' }
          ],
          observe: { ar: 'بص على الفرق بين work note وresolution: الأولى ملاحظة أثناء الشغل، التانية اللي المستخدم بيقراها. وبص على الـ activity log بترتيب الأحداث.', en: 'Notice the difference between a work note and a resolution: one is a working note, the other is what the user reads. Watch the activity log order the events.' },
          writeup: { ar: 'في GitHub tickets/: رقم التذكرة، النوع، الأولوية، الخطوات، والحل. ٦ سطور كفاية.', en: 'In GitHub tickets/: ticket number, type, priority, steps, resolution. Six lines is enough.' }
        },
        {
          kind: 'external',
          title: { ar: 'لاب خارجي — ServiceNow Developer Program', en: 'External lab — ServiceNow Developer Program' },
          href: 'https://developer.servicenow.com/',
          note: { ar: 'نسخة تطوير مجانية (Personal Developer Instance) لو نسختك خلصت مدتها.', en: 'A free Personal Developer Instance if yours expires.' }
        }
      ],
      cert: {
        free: [{ ar: 'Alison Learner Record — مجاني، بيتحمّل من حسابك.', en: 'Alison Learner Record — free, downloadable from your account.' }],
        paid: [{ ar: 'ITIL 4 Foundation من PeopleCert — بفلوس. مش دلوقتي.', en: 'ITIL 4 Foundation from PeopleCert — paid. Not now.' }]
      },
      checks: [
        { ar: 'خلصت موديولات ITIL 4', en: 'Finished the ITIL 4 modules' },
        { ar: 'عملت تذكرة shared folder وقفلتها', en: 'Opened and closed the shared-folder ticket' },
        { ar: 'عملت تذكرة Outlook sync وقفلتها', en: 'Opened and closed the Outlook-sync ticket' },
        { ar: 'كتبت التذكرتين في GitHub', en: 'Wrote both tickets up in GitHub' }
      ]
    },

    /* ---------------------------------------------------------------- 2 */
    {
      id: 'monitor', n: 2,
      gap: { ar: 'في ٢٦ إعلان من ٥١ · و٦ من ٩ إعلانات NOC', en: 'in 26 of 51 ads · 6 of 9 NOC ads' },
      title: { ar: 'المراقبة والتنبيهات', en: 'Monitoring & alerts' },
      learn: { ar: 'المراقبة من الصفر: SNMP، الـ CPU والرام والديسك، up/down للروابط والسويتشات، وإزاي التنبيه يتحول لتذكرة.', en: 'Monitoring from scratch: SNMP, CPU/RAM/disk, up/down on links and switches, and how an alert becomes a ticket.' },
      videos: [
        { text: 'Zabbix — official documentation (Getting started)', href: 'https://www.zabbix.com/documentation/current/en/manual/quickstart', note: { ar: 'مفيش playlist عربية اتأكدت منها لـ Zabbix. الوثيقة الرسمية مرتبة زي كورس قصير.', en: 'No Arabic Zabbix playlist verified. The official quickstart reads like a short course.' } }
      ],
      reading: [
        { text: 'Zabbix — download and install', href: 'https://www.zabbix.com/download', note: { ar: 'مفتوح المصدر ومجاني بالكامل.', en: 'Open source and fully free.' } },
        { text: 'PRTG — download (free edition)', href: 'https://www.paessler.com/prtg/download', note: { ar: '٣٠ يوم كامل بعدها ١٠٠ sensor مجانًا للأبد.', en: '30 full days, then 100 sensors free for good.' } }
      ],
      labs: [
        {
          kind: 'own',
          title: { ar: 'لاب ٢ — راقب سيرفر وخلّي التنبيه يفتح تذكرة', en: 'Lab 2 — watch a server, let the alert open a ticket' },
          goal: { ar: 'تركّب Zabbix، تضيف Windows Server كـ host، وتخلق تنبيه حقيقي يتحول لتذكرة مكتوبة.', en: 'Install Zabbix, add the Windows Server as a host, and make a real alert turn into a written ticket.' },
          steps: [
            { ar: 'نزّل Zabbix Appliance (OVA) وشغّله في VMware على نفس شبكة اللاب.', en: 'Download the Zabbix Appliance (OVA) and run it in VMware on the lab network.' },
            { ar: 'افتح الواجهة، ودخل بـ Admin / zabbix.', en: 'Open the web UI and sign in with Admin / zabbix.' },
            { ar: 'Data collection ثم Hosts ثم Create host. الاسم: WIN-SRV. الـ group: Windows servers.', en: 'Data collection → Hosts → Create host. Name: WIN-SRV. Group: Windows servers.' },
            { ar: 'ضيف interface بالـ IP بتاع Windows Server، واربطه بـ template «Windows by Zabbix agent».', en: 'Add an interface with the Windows Server IP and link the "Windows by Zabbix agent" template.' },
            { ar: 'نزّل الـ agent على السيرفر، وسجّله على IP الـ Zabbix، وشغّل الخدمة.', en: 'Install the agent on the server, point it at the Zabbix IP, start the service.' },
            { ar: 'استنى دقيقتين، وبص على Latest data: لازم تشوف CPU وMemory والديسك.', en: 'Wait two minutes, then open Latest data: you should see CPU, memory, disk.' },
            { ar: 'اعمل trigger: disk space أقل من ١٠٪ جيجا. وجرّب تفجّره بإنك تملأ الملفات مؤقتًا.', en: 'Create a trigger: free disk space under 10 GB. Force it by filling the disk temporarily.' },
            { ar: 'لما التنبيه يظهر، افتح تذكرة في ServiceNow بنفس اسم التنبيه، وحط اللينك للـ graph في الـ work note.', en: 'When the alert fires, open a ServiceNow ticket named after the alert and put the graph link in the work note.' }
          ],
          observe: { ar: 'الفرق بين item وtrigger: الـ item بيقيس، الـ trigger بيقرر امتى ده مشكلة. وبص على severity بتعمل إيه في قايمة التنبيهات.', en: 'The difference between an item and a trigger: items measure, triggers decide when it is a problem. Watch what severity does to the alert list.' },
          writeup: { ar: 'تذكرة واحدة فيها: التنبيه، الـ severity، إيه اللي سببه، وإيه اللي عملته. وصورة للـ graph.', en: 'One ticket with: the alert, its severity, what caused it, what you did. Plus a screenshot of the graph.' }
        }
      ],
      cert: {
        free: [],
        paid: [
          { ar: 'Zabbix Certified User — بفلوس.', en: 'Zabbix Certified User — paid.' },
          { ar: 'PRTG Certified — بفلوس.', en: 'PRTG Certified — paid.' }
        ]
      },
      checks: [
        { ar: 'ركّبت Zabbix وشفت أول graph', en: 'Installed Zabbix and saw a first graph' },
        { ar: 'ضفت Windows Server كـ host', en: 'Added the Windows Server as a host' },
        { ar: 'عملت trigger وبعت تنبيه', en: 'Built a trigger that fires' },
        { ar: 'التنبيه بقى تذكرة مكتوبة', en: 'Turned the alert into a written ticket' }
      ]
    },

    /* ---------------------------------------------------------------- 3 */
    {
      id: 'os', n: 3,
      gap: { ar: 'بلوك ١ في خطتك · انت شغال فيه بالفعل', en: 'block 1 of your plan · already in progress' },
      title: { ar: 'Windows و Linux', en: 'Windows & Linux' },
      learn: { ar: 'Active Directory وGPO عملي على Windows Server، وأساسيات Linux: مستخدمين، صلاحيات، خدمات، ولوجز.', en: 'Active Directory and GPO on Windows Server, plus Linux basics: users, permissions, services, logs.' },
      videos: [
        { text: 'Mohamed El-Tanany — Windows Server 2022', href: 'https://www.youtube.com/playlist?list=PLLlr6jKKdyK1llkvqlu4DSqtYN46fQo92', note: { ar: 'دروس ١١–٢٤ و٣٨–٤٤. عربي، مجاني.', en: 'Lessons 11–24 and 38–44. Arabic, free.' } }
      ],
      reading: [
        { text: 'NDG Linux Unhatched — Cisco NetAcad', href: 'https://www.netacad.com/courses/os-it/ndg-linux-unhatched', note: { ar: '٨ ساعات، مجاني، وبادج في الآخر.', en: '8 hours, free, with a badge at the end.' } }
      ],
      labs: [
        {
          kind: 'own',
          title: { ar: 'لاب ٣ — OU وGPO وسياسة كلمة سر', en: 'Lab 3 — OU, GPO and a password policy' },
          goal: { ar: 'تبني تنظيم مستخدمين حقيقي في الدومين، وتفرض عليه سياسة من الـ GPO.', en: 'Build a real user structure in the domain and enforce a policy on it through a GPO.' },
          steps: [
            { ar: 'على الـ DC: Active Directory Users and Computers ثم New ثم Organizational Unit. الاسم: LAB\\Staff.', en: 'On the DC: Active Directory Users and Computers → New → Organizational Unit. Name: LAB\\Staff.' },
            { ar: 'اعمل OU تانية اسمها LAB\\Students، وضيف مستخدم في كل واحدة.', en: 'Create a second OU, LAB\\Students, and add one user to each.' },
            { ar: 'Group Policy Management ثم اعمل GPO جديد اسمه «Password Policy» واربطه بالدومين.', en: 'Group Policy Management → create a GPO named "Password Policy" and link it to the domain.' },
            { ar: 'عدّل: Computer Configuration ثم Policies ثم Windows Settings ثم Security Settings ثم Account Policies ثم Password Policy. الحد الأدنى ١٠ حروف.', en: 'Edit: Computer Configuration → Policies → Windows Settings → Security Settings → Account Policies → Password Policy. Minimum length 10.' },
            { ar: 'على جهاز العميل: gpupdate /force، وبعدين جرّب تغيّر كلمة سر بكلمة قصيرة.', en: 'On the client: gpupdate /force, then try changing a password to a short one.' },
            { ar: 'شغّل gpresult /r واكتب اسم الـ GPO اللي اتطبق.', en: 'Run gpresult /r and note which GPO applied.' }
          ],
          observe: { ar: 'الفرق بين Computer Configuration وUser Configuration: الأولى بتتطبق على الجهاز نفسه مهما كان مين داخل.', en: 'The difference between Computer Configuration and User Configuration: the first applies to the machine whoever logs in.' },
          writeup: { ar: 'تذكرة: «Password policy not applying to LAB\\Staff» — إزاي اكتشفت، إيه السبب، وإزاي ظبطتها.', en: 'A ticket: "Password policy not applying to LAB\\Staff" — how you found it, the cause, the fix.' }
        }
      ],
      cert: {
        free: [{ ar: 'بادج Cisco لـ Linux Unhatched — مجاني.', en: 'Cisco badge for Linux Unhatched — free.' }],
        paid: [{ ar: 'Microsoft Applied Skills — مجاني في الواقع (لاب ساعتين).', en: 'Microsoft Applied Skills — actually free (two-hour lab).' }]
      },
      checks: [
        { ar: 'خلصت دروس El-Tanany المطلوبة', en: 'Finished the assigned El-Tanany lessons' },
        { ar: 'عملت OU وGPO في الدومين', en: 'Built an OU and a GPO in the domain' },
        { ar: 'خلصت Linux Unhatched', en: 'Finished Linux Unhatched' },
        { ar: 'كتبت تذكرة login مش شغال', en: 'Wrote the login-failure ticket' }
      ]
    },

    /* ---------------------------------------------------------------- 4 */
    {
      id: 'infra', n: 4,
      gap: { ar: 'بلوك ٢ في خطتك · بعد Windows و Linux', en: 'block 2 of your plan · after Windows & Linux' },
      title: { ar: 'تأمين الشبكة الداخلية', en: 'Securing the LAN' },
      learn: { ar: 'تأمين السويتش: port security، DHCP snooping، Dynamic ARP Inspection، وACL.', en: 'Switch hardening: port security, DHCP snooping, Dynamic ARP Inspection, ACLs.' },
      videos: [],
      reading: [
        { text: 'Cisco — Catalyst switch port security configuration', href: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst2960/software/release/15-0_2_se/configuration/guide/scg/swportsec.html', note: { ar: 'مرجع الأوامر. اللي محتاجه منه أول صفحتين.', en: 'The command reference. You need the first two pages of it.' } }
      ],
      labs: [
        {
          kind: 'own',
          title: { ar: 'لاب ٤ — اكسر السويتش وصلّحه', en: 'Lab 4 — break the switch, then fix it' },
          goal: { ar: 'تشغّل port security وDHCP snooping وDAI، وتشوف بعينك rogue DHCP بيحصل إيه.', en: 'Enable port security, DHCP snooping and DAI, then watch what a rogue DHCP actually does.' },
          steps: [
            { ar: 'في Packet Tracer: سويتش + راوتر (DHCP server شرعي) + سويتش تاني عليه سيرفر DHCP وهمي.', en: 'In Packet Tracer: a switch, a router as the legitimate DHCP server, and a second switch with a fake DHCP server.' },
            { ar: 'على السويتش: ip dhcp snooping، وحدد الـ uplink كـ trusted: ip dhcp snooping trust.', en: 'On the switch: ip dhcp snooping, and mark the uplink trusted: ip dhcp snooping trust.' },
            { ar: 'شغّل DAI: ip arp inspection vlan 10، وحدد المنفذ الموثوق.', en: 'Turn on DAI: ip arp inspection vlan 10, and mark the trusted port.' },
            { ar: 'على منفذ المستخدم: switchport port-security، maximum 1، violation shutdown.', en: 'On the user port: switchport port-security, maximum 1, violation shutdown.' },
            { ar: 'الآن اكسرها: وصّل سيرفر DHCP الوهمي على منفذ غير موثوق. سجّل إيه اللي حصل في السويتش.', en: 'Now break it: plug the fake DHCP server into an untrusted port. Note what the switch does.' },
            { ar: 'بص على show ip dhcp snooping binding وshow port-security interface، وشوف المنفذ اللي اتقفل.', en: 'Check show ip dhcp snooping binding and show port-security interface, and see the port that went down.' }
          ],
          observe: { ar: 'الفرق بين err-disabled وshutdown عادي: المنفذ بيقفل لوحده، ولازم انت اللي تفتحه. ده اللي بيخلي الهجوم يفشل.', en: 'The difference between err-disabled and a plain shutdown: the port closes itself and only you can reopen it. That is what stops the attack.' },
          writeup: { ar: 'تذكرة: «Users got wrong DHCP address» — إيه اللي شفته، إزاي عرفت إنه rogue، وإيه اللي عملته.', en: 'A ticket: "Users got wrong DHCP address" — what you saw, how you knew it was rogue, what you did.' }
        }
      ],
      cert: { free: [], paid: [] },
      checks: [
        { ar: 'ضبطت port security على سويتش', en: 'Configured port security on a switch' },
        { ar: 'شغّلت DHCP snooping وDAI', en: 'Enabled DHCP snooping and DAI' },
        { ar: 'كتبت تذكرة rogue DHCP', en: 'Wrote the rogue-DHCP ticket' }
      ]
    },

    /* ---------------------------------------------------------------- 5 */
    {
      id: 'fw', n: 5,
      gap: { ar: 'في ١٥ إعلان من ٥١ · و٨ من ٩ إعلانات NOC · بلوك ٣', en: 'in 15 of 51 ads · 8 of 9 NOC ads · block 3' },
      title: { ar: 'فايروول بلمسة حقيقية', en: 'Hands-on firewall' },
      learn: { ar: 'الفايروول من جوه: policy، NAT، VIP، الراوتنج، واللوجز. وإزاي تقرا policy ID في اللوج وتعرف ليه البلوك حصل.', en: 'The firewall from inside: policy, NAT, VIP, routing, logs. And how to read a policy ID in the log to see why traffic was blocked.' },
      videos: [
        { text: 'Fortinet Training Institute — NSE 1 و2 و3', href: 'https://training.fortinet.com/', note: { ar: 'كورسات مجانية بفيديو وامتحان أونلاين. NSE 3 = FortiGate Operator.', en: 'Free courses with video and an online exam. NSE 3 = FortiGate Operator.' } }
      ],
      reading: [
        { text: 'Fortinet — product downloads (FortiGate VM eval)', href: 'https://www.fortinet.com/support/product-downloads', note: { ar: 'نسخة تجريبية بتشتغل على VMware.', en: 'Evaluation image that runs on VMware.' } },
        { text: 'Palo Alto — Cybersecurity Academy (learner)', href: 'https://www.paloaltonetworks.com/services/education/academy/learner', note: { ar: 'كورسات مجانية بشهادة إتمام. مفيش جهاز مجاني للبالو التو.', en: 'Free courses with a completion certificate. No free Palo Alto VM.' } }
      ],
      labs: [
        {
          kind: 'own',
          title: { ar: 'لاب ٥ — أول policy وNAT على FortiGate', en: 'Lab 5 — first policy and NAT on FortiGate' },
          goal: { ar: 'تشغّل FortiGate VM، تعدّي ترافيك من LAN للإنترنت، وتقرا في اللوج ليه بلوك معين حصل.', en: 'Run a FortiGate VM, pass traffic from LAN to the internet, and read in the log why one block happened.' },
          steps: [
            { ar: 'نزّل FortiGate VM eval (ملف OVF/OVA) من صفحة التحميل، وشغّله في VMware.', en: 'Download the FortiGate VM eval (OVF/OVA) from the download page and run it in VMware.' },
            { ar: 'ادخل بـ admin وبدون باسورد، وعيّن IP على port1 (management) من نفس شبكتك.', en: 'Sign in as admin with no password, and give port1 (management) an IP on your lab network.' },
            { ar: 'افتح https على العنوان ده، وكمّل الـ setup wizard: hostname، وadmin password.', en: 'Open https on that address and finish the setup wizard: hostname, admin password.' },
            { ar: 'ظبط port2 كـ LAN: 192.168.10.1/24، وشغّل DHCP عليها.', en: 'Set port2 as LAN: 192.168.10.1/24, and enable DHCP on it.' },
            { ar: 'اعمل Policy: Incoming port2 ثم Outgoing port1، Source all، Service ALL، NAT enabled.', en: 'Create a policy: incoming port2 → outgoing port1, source all, service ALL, NAT enabled.' },
            { ar: 'وصّل VM عميل على port2، وخد IP، وجرّب ping 8.8.8.8.', en: 'Attach a client VM to port2, take a DHCP address, and ping 8.8.8.8.' },
            { ar: 'اعمل policy تانية فوقها بتمنع HTTP، وجرّب تفتح موقع. وبعدين Log & Report ثم Forward Traffic، ودوّر على البلوك.', en: 'Add a second policy above it that blocks HTTP, try to open a site, then go to Log & Report → Forward Traffic and find the block.' },
            { ar: 'من اللوج: سجّل الـ policy ID، والـ source، والـ destination، وسبب البلوك.', en: 'From the log, note the policy ID, source, destination and the block reason.' }
          ],
          observe: { ar: 'الـ policy ID في اللوج هو اللي بيوصلك للسطر اللي منع الترافيك. ده أول حاجة بتعملها في شغل الفايروول الحقيقي.', en: 'The policy ID in the log is what takes you to the rule that blocked the traffic. That is the first move in real firewall work.' },
          writeup: { ar: 'تذكرة: «Site X unreachable from LAN» — اللوج، الـ policy ID، والسبب، وإيه اللي غيّرته.', en: 'A ticket: "Site X unreachable from LAN" — the log, the policy ID, the reason, and what you changed.' }
        }
      ],
      cert: {
        free: [
          { ar: 'NSE 1 و2 — إكمال كورس أونلاين، مجاني.', en: 'NSE 1 and 2 — free online course completion.' },
          { ar: 'NSE 3 (FortiGate Operator) — امتحان أونلاين مجاني.', en: 'NSE 3 (FortiGate Operator) — free online exam.' }
        ],
        paid: [{ ar: 'NSE 4 — امتحان بروكتور بفلوس. مش دلوقتي.', en: 'NSE 4 — paid proctored exam. Not now.' }]
      },
      checks: [
        { ar: 'خلصت NSE 1 و2', en: 'Finished NSE 1 and 2' },
        { ar: 'عدّيت امتحان NSE 3', en: 'Passed the NSE 3 exam' },
        { ar: 'شغّلت FortiGate VM وعملت policy', en: 'Ran a FortiGate VM and built a policy' },
        { ar: 'لاقيت البلوك في اللوج بالـ policy ID', en: 'Found the block in the log by policy ID' }
      ]
    },

    /* ---------------------------------------------------------------- 6 */
    {
      id: 'siem', n: 6,
      gap: { ar: 'SIEM في ٨ وEDR في ٧ من ٢٤ إعلان أمني · بلوك ٤', en: 'SIEM in 8, EDR in 7 of 24 security ads · block 4' },
      title: { ar: 'SIEM وتحليل التنبيهات', en: 'SIEM & alert triage' },
      learn: { ar: 'تحليل لوج، إزاي تعرف التنبيه الحقيقي من الضوضاء، MITRE، والتصعيد.', en: 'Log analysis, telling a real alert from noise, MITRE, and escalation.' },
      videos: [
        { text: 'Splunk — free training', href: 'https://www.splunk.com/en_us/training/free-courses/overview.html', note: { ar: 'Intro to Splunk وUsing Fields. مجانًا.', en: 'Intro to Splunk and Using Fields. Free.' } }
      ],
      reading: [
        { text: 'Wazuh — installation guide', href: 'https://documentation.wazuh.com/current/installation-guide/index.html', note: { ar: 'SIEM وXDR مفتوح المصدر، مجاني.', en: 'Open-source SIEM and XDR, free.' } },
        { text: 'CyberDefenders — free labs', href: 'https://cyberdefenders.org/', note: { ar: 'اللابز المجانية هي المفيدة، مش شهادة CCD المدفوعة.', en: 'The free labs are what helps, not the paid CCD exam.' } }
      ],
      labs: [
        {
          kind: 'own',
          title: { ar: 'لاب ٦ — failed logons على Wazuh', en: 'Lab 6 — failed logons in Wazuh' },
          goal: { ar: 'تولّد هجوم تخمين كلمة سر على Windows، وتشوف Wazuh بيكتشفه، وتكتب قرار التصعيد.', en: 'Generate a password-guessing attack on Windows, see Wazuh catch it, and write the escalation decision.' },
          steps: [
            { ar: 'ركّب Wazuh (OVA أو على Ubuntu) على نفس شبكة اللاب.', en: 'Install Wazuh (OVA or on Ubuntu) on the lab network.' },
            { ar: 'ضيف الـ agent على Windows Server، وشغّل الخدمة.', en: 'Add the agent on the Windows Server and start the service.' },
            { ar: 'من جهاز تاني، جرّب ١٠ مرات login غلط على حساب موجود.', en: 'From another machine, try 10 wrong logins on an existing account.' },
            { ar: 'في Wazuh: ابحث عن rule group authentication_failed، وشوف التنبيه ظهر.', en: 'In Wazuh, search the authentication_failed rule group and watch the alert appear.' },
            { ar: 'جرّب nmap سريع من نفس الجهاز، وشوف التنبيه التاني.', en: 'Run a quick nmap from the same machine and watch the second alert.' },
            { ar: 'اكتب في التقرير: التنبيه بيدل على إيه، إيه الـ false positive المحتمل، ومين بيتصعّد.', en: 'Write in the report: what the alert means, the likely false positive, and who gets escalated.' }
          ],
          observe: { ar: 'الـ rule level: مش كل تنبيه بيستاهل تصعيد. المستوى العالي = كلام تاني.', en: 'The rule level: not every alert deserves escalation. A high level is a different conversation.' },
          writeup: { ar: 'تقرير تنبيه من ٥ سطور + تذكرة في GitHub. وده اللي هتحكيه في انترفيو SOC.', en: 'A five-line alert report plus a GitHub ticket. This is what you talk about in a SOC interview.' }
        },
        {
          kind: 'external',
          title: { ar: 'لاب خارجي — CyberDefenders', en: 'External lab — CyberDefenders' },
          href: 'https://cyberdefenders.org/',
          note: { ar: 'لابات SIEM وDFIR مجانية. ابدأ بواحد سهل.', en: 'Free SIEM and DFIR labs. Start with an easy one.' }
        }
      ],
      cert: {
        free: [
          { ar: 'بادجات ونقاط CyberDefenders — مجانية.', en: 'CyberDefenders badges and points — free.' },
          { ar: 'شهادة TechBiz SOC في آخر التراكات.', en: 'TechBiz SOC certificate at the end of the track.' }
        ],
        paid: [{ ar: 'CCD من CyberDefenders — بفلوس.', en: 'CyberDefenders CCD — paid.' }]
      },
      checks: [
        { ar: 'ركّبت Wazuh وشفت تنبيه حقيقي', en: 'Installed Wazuh and saw a real alert' },
        { ar: 'حللت lab على CyberDefenders', en: 'Solved a CyberDefenders lab' },
        { ar: 'كتبت تقرير تنبيه واحد', en: 'Wrote one alert report' },
        { ar: 'بدأت TechBiz SOC', en: 'Started TechBiz SOC' }
      ]
    },

    /* ---------------------------------------------------------------- 7 */
    {
      id: 'm365', n: 7,
      gap: { ar: 'في ٩ إعلانات من ٥١ · آخر مرحلة', en: 'in 9 of 51 ads · last stage' },
      title: { ar: 'Microsoft 365 و Entra و Intune', en: 'Microsoft 365, Entra & Intune' },
      learn: { ar: 'هويات M365، الترخيص، إدارة الأجهزة، ومهام الدعم اليومية على ويندوز ١١ وOutlook.', en: 'M365 identities, licensing, device management, and day-one helpdesk tasks on Windows 11 and Outlook.' },
      videos: [],
      reading: [
        { text: 'Microsoft 365 Fundamentals — learning path', href: 'https://learn.microsoft.com/en-us/credentials/certifications/microsoft-365-fundamentals/', note: { ar: 'مسارات Microsoft Learn مجانية بالكامل.', en: 'Microsoft Learn paths are entirely free.' } },
        { text: 'Microsoft Entra ID', href: 'https://learn.microsoft.com/en-us/credentials/certifications/identity-and-access-administrator/', note: { ar: 'الهويات والصلاحيات والـ conditional access.', en: 'Identities, roles, conditional access.' } },
        { text: 'Endpoint Administrator (Intune)', href: 'https://learn.microsoft.com/en-us/credentials/certifications/modern-desktop/', note: { ar: 'إدارة الأجهزة.', en: 'Device management.' } }
      ],
      labs: [
        {
          kind: 'external',
          title: { ar: 'لاب خارجي — Microsoft Learn sandbox', en: 'External lab — Microsoft Learn sandbox' },
          href: 'https://learn.microsoft.com/en-us/training/',
          note: { ar: 'كل موديول فيه sandbox مجاني بتجرب فيه على بيئة حقيقية من غير كارت.', en: 'Each module carries a free sandbox where you practise on a real environment with no card.' }
        },
        {
          kind: 'own',
          title: { ar: 'لاب ٧ — خريطة مستخدم في M365', en: 'Lab 7 — map a user in M365' },
          goal: { ar: 'تفهم مين بيملك إيه: المستخدم، الترخيص، الجهاز، والبريد — على ورق قبل أي منصة.', en: 'Understand who owns what: the user, the licence, the device, the mailbox — on paper before any platform.' },
          steps: [
            { ar: 'اختار مستخدم وهمي: اسم، قسم، جهاز، وبريد.', en: 'Pick a fictional user: name, department, device, mailbox.' },
            { ar: 'اكتب على ورق: الترخيص المطلوب (Business Basic أو Standard)، والجهاز (Intune enrolled أو لأ).', en: 'Write down: the licence needed (Business Basic or Standard) and whether the device is Intune-enrolled.' },
            { ar: 'اكتب ٣ تذاكر متوقعة للمستخدم ده: مشكلة بريد، مشكلة تسجيل دخول، ومشكلة جهاز.', en: 'Write the three tickets this user would raise: mail, sign-in, device.' },
            { ar: 'افتح مسار Microsoft Learn وقارن إجاباتك بالمصطلحات الرسمية، وصحّح.', en: 'Open the Microsoft Learn path, compare your answers with the official terms, and correct them.' }
          ],
          observe: { ar: 'الفرق بين Entra ID وAD المحلي: نفس الفكرة، مكان مختلف، وده اللي بيلخبط الناس في الانترفيو.', en: 'The difference between Entra ID and on-prem AD: same idea, different place — that is what trips people up in interviews.' },
          writeup: { ar: 'صفحة واحدة: المستخدم، ترخيصه، جهازه، والتذاكر المتوقعة.', en: 'One page: the user, their licence, their device, the expected tickets.' }
        }
      ],
      cert: {
        free: [{ ar: 'Microsoft Applied Skills — مجاني، credential على بروفايل Learn.', en: 'Microsoft Applied Skills — free, a credential on your Learn profile.' }],
        paid: [{ ar: 'MS-900 وMD-102 — حوالي ٩٩ دولار للامتحان. مش دلوقتي.', en: 'MS-900 and MD-102 — about 99 USD each. Not now.' }]
      },
      checks: [
        { ar: 'خلصت مسار M365 Fundamentals', en: 'Finished the M365 Fundamentals path' },
        { ar: 'خلصت مسار Entra ID', en: 'Finished the Entra ID path' },
        { ar: 'عدّيت Applied Skills واحد', en: 'Passed one Applied Skills assessment' }
      ]
    },

    /* ---------------------------------------------------------------- 8 */
    {
      id: 'docs', n: 8,
      gap: { ar: 'مطلوب في ٤٤ إعلان من ٥١ · مع كل مرحلة', en: 'wanted in 44 of 51 ads · runs alongside everything' },
      title: { ar: 'التوثيق و RCA', en: 'Write-ups & RCA' },
      learn: { ar: 'تكتب المشكلة بشكل بيتقرأ: symptom، diagnosis، cause، fix، verification، lesson.', en: 'Write a fault so it reads: symptom, diagnosis, cause, fix, verification, lesson.' },
      videos: [],
      reading: [
        { text: 'ريبو اللابات — فولدر tickets', href: 'https://github.com/Hamdy2004-elseady/network-security-labs', note: { ar: 'فيه تذكرتين من قبل كده كمرجع للفورمات.', en: 'Two earlier tickets are there as the format reference.' } }
      ],
      labs: [
        {
          kind: 'own',
          title: { ar: 'لاب ٨ — حوّل أي مشكلة لتذكرة', en: 'Lab 8 — turn any fault into a ticket' },
          goal: { ar: 'تكتب ٦ سطور تخلي أي حد يفهم المشكلة من غير ما يسألك.', en: 'Write six lines that let anyone understand the fault without asking you.' },
          steps: [
            { ar: 'خد آخر مشكلة قابلتك في أي لاب من اللي فوق.', en: 'Take the last fault you hit in any lab above.' },
            { ar: 'اكتب Symptom: إيه اللي المستخدم شافه، من غير تفسير.', en: 'Write Symptom: what the user saw, without interpretation.' },
            { ar: 'اكتب Diagnosis: إيه اللي جربته، وإيه اللي ظهر.', en: 'Write Diagnosis: what you tried, what it showed.' },
            { ar: 'اكتب Cause وFix وVerification: إزاي اتأكدت إنه اتحل فعلًا.', en: 'Write Cause, Fix and Verification: how you proved it was actually fixed.' },
            { ar: 'اكتب Lesson: إيه اللي هتعمله مختلف المرة الجاية.', en: 'Write Lesson: what you will do differently next time.' }
          ],
          observe: { ar: 'الـ verification هو اللي بيفرق بين تذكرة وتقرير. من غيره مفيش دليل إنك حلّيت.', en: 'Verification is what separates a ticket from a report. Without it there is no proof you fixed anything.' },
          writeup: { ar: 'ارفعها في tickets/ على GitHub، وسمّيها ticket-0X-اسم-المشكلة.md.', en: 'Upload it to tickets/ on GitHub, named ticket-0X-problem-name.md.' }
        }
      ],
      cert: { free: [], paid: [] },
      checks: [
        { ar: 'عندي ٥ تذاكر موثقة على الأقل', en: 'I have at least 5 written tickets' },
        { ar: 'كل تذكرة مربوطة بلاب حقيقي', en: 'Every ticket maps to a real lab' }
      ]
    }
  ]
};

/* ==========================================================================
   Quizzes — one short check per node.
   A node counts as done only when every checklist item is ticked AND its
   quiz is passed. Questions are plain data; `correct` is the 0-based index.
   ========================================================================== */

window.MASAR.quizzes = {
  itsm: [
    {
      q: { ar: 'مستخدم بيقول إن الطابعة وقفت لكل القسم. ده إيه؟', en: 'A user says the printer is down for the whole floor. What is it?' },
      a: [
        { ar: 'service request', en: 'a service request' },
        { ar: 'incident', en: 'an incident' },
        { ar: 'change', en: 'a change' }
      ],
      correct: 1,
      why: { ar: 'حاجة كانت شغالة ووقفت = incident. الطلب العادي زي «عايز صلاحية» = service request.', en: 'Something that worked and stopped is an incident. A normal ask, like access, is a service request.' }
    },
    {
      q: { ar: 'إيه الفرق بين work note وresolution؟', en: 'What separates a work note from a resolution?' },
      a: [
        { ar: 'مفيش فرق، الاتنين للمستخدم', en: 'Nothing, both go to the user' },
        { ar: 'الـ work note ملاحظة داخلية، والـ resolution اللي المستخدم بيقراه', en: 'A work note is internal; the resolution is what the user reads' },
        { ar: 'الـ resolution بيتكتب الأول', en: 'The resolution is written first' }
      ],
      correct: 1,
      why: { ar: 'الـ work notes للفريق، والـ resolution هو اللي بيقفل التذكرة قدام المستخدم.', en: 'Work notes are for the team; the resolution closes the ticket in front of the user.' }
    }
  ],
  monitor: [
    {
      q: { ar: 'الـ trigger في Zabbix بيعمل إيه؟', en: 'What does a Zabbix trigger do?' },
      a: [
        { ar: 'بيقيس القيمة', en: 'It measures the value' },
        { ar: 'بيقرر امتى القيمة دي بقت مشكلة', en: 'It decides when that value is a problem' },
        { ar: 'بياخد نسخة احتياطية', en: 'It takes a backup' }
      ],
      correct: 1,
      why: { ar: 'الـ item بيقيس، الـ trigger بيحط الشرط، والـ action بيبعت التنبيه.', en: 'The item measures, the trigger sets the condition, the action sends the alert.' }
    },
    {
      q: { ar: 'تنبيه «الديسك ٩١٪» جه الساعة ٢ الفجر ومحدش شافه. إيه أول حاجة ناقصة في الإعداد؟', en: 'A disk-91% alert fired at 2am and nobody saw it. What is missing in the setup?' },
      a: [
        { ar: 'الـ trigger غلط', en: 'The trigger is wrong' },
        { ar: 'مفيش escalation أو إشعار لمين مسؤول', en: 'No escalation or notification to an owner' },
        { ar: 'الـ agent مش شغال', en: 'The agent is not running' }
      ],
      correct: 1,
      why: { ar: 'التنبيه اللي محدش بيوصله مش تنبيه. الإعداد لازم يقول مين بيتبعتله وامتى.', en: 'An alert nobody receives is not an alert. The setup must say who gets it, and when.' }
    }
  ],
  os: [
    {
      q: { ar: 'الـ GPO اللي في Computer Configuration بيتطبق على مين؟', en: 'Who does a Computer Configuration GPO apply to?' },
      a: [
        { ar: 'المستخدم اللي داخل بس', en: 'Only the logged-in user' },
        { ar: 'الجهاز نفسه، مهما كان مين داخل', en: 'The machine itself, whoever logs in' },
        { ar: 'السيرفر بس', en: 'The server only' }
      ],
      correct: 1,
      why: { ar: 'Computer Configuration بتمشي على الجهاز، وUser Configuration بتمشي مع المستخدم.', en: 'Computer Configuration follows the machine; User Configuration follows the user.' }
    },
    {
      q: { ar: 'مستخدم مش قادر يعمل login على الدومين. إيه أول حاجة تبص عليها؟', en: 'A user cannot log in to the domain. What do you check first?' },
      a: [
        { ar: 'تعيد تشغيل السيرفر', en: 'Reboot the server' },
        { ar: 'حساب المستخدم في AD: مقفول، أو الباسورد انتهى، أو الحساب في OU عليها سياسة', en: 'The AD account: locked, expired password, or an OU policy' },
        { ar: 'تغيّر كارت الشبكة', en: 'Swap the network card' }
      ],
      correct: 1,
      why: { ar: 'ابدأ من الحساب والسياسة، مش من الهاردوير. ده اللي بيوفر وقت.', en: 'Start at the account and policy, not the hardware. That is what saves time.' }
    }
  ],
  infra: [
    {
      q: { ar: 'DHCP snooping بيمنع إيه بالظبط؟', en: 'What does DHCP snooping actually stop?' },
      a: [
        { ar: 'أي جهاز ياخد IP', en: 'Any device getting an IP' },
        { ar: 'سيرفر DHCP غير موثوق يوزّع عناوين غلط', en: 'An untrusted DHCP server handing out wrong addresses' },
        { ar: 'ARP spoofing', en: 'ARP spoofing' }
      ],
      correct: 1,
      why: { ar: 'الـ snooping بيمنع رسايل DHCP من منافذ غير موثوقة. الـ ARP ليه DAI.', en: 'Snooping blocks DHCP messages from untrusted ports. ARP is DAI\'s job.' }
    },
    {
      q: { ar: 'المنفذ بقى err-disabled بسبب port security. إيه اللي بيرجّعه؟', en: 'A port went err-disabled from port security. What brings it back?' },
      a: [
        { ar: 'بيرجع لوحده بعد دقيقة', en: 'It recovers by itself after a minute' },
        { ar: 'لازم حد يشيل السبب ويعمل shutdown ثم no shutdown', en: 'Someone has to clear the cause, then shutdown and no shutdown' },
        { ar: 'إعادة تشغيل السويتش', en: 'Rebooting the switch' }
      ],
      correct: 1,
      why: { ar: 'المنفذ بيقفل لوحده ومش بيرجع لوحده — ده اللي بيوقف الهجوم.', en: 'The port closes itself and does not reopen itself — that is what stops the attack.' }
    }
  ],
  fw: [
    {
      q: { ar: 'في لوج الفورتينت، إيه اللي بيوصلك للسطر اللي منع الترافيك؟', en: 'In a FortiGate log, what takes you to the rule that blocked the traffic?' },
      a: [
        { ar: 'الـ source IP بس', en: 'The source IP only' },
        { ar: 'الـ policy ID', en: 'The policy ID' },
        { ar: 'وقت الحدث', en: 'The event time' }
      ],
      correct: 1,
      why: { ar: 'الـ policy ID بيوديك على الـ policy بالظبط. ده أول رقم بتدور عليه.', en: 'The policy ID takes you to the exact policy. That is the first number you look for.' }
    },
    {
      q: { ar: 'policy من LAN للإنترنت شغالة، بس المواقع مش بتفتح. إيه أكتر سبب محتمل؟', en: 'A LAN-to-internet policy exists but sites do not open. Most likely cause?' },
      a: [
        { ar: 'الـ NAT مش مفعّل على الـ policy', en: 'NAT is not enabled on the policy' },
        { ar: 'الـ FortiGate مش متوصل بالكهربا', en: 'The FortiGate is unplugged' },
        { ar: 'الـ LAN على نفس subnet بتاع الـ WAN', en: 'The LAN is on the same subnet as the WAN' }
      ],
      correct: 0,
      why: { ar: 'من غير NAT، الـ private IP بيطلع للإنترنت ويرجع مفيش رد. ده أشهر خطأ أول يوم.', en: 'Without NAT the private IP leaves and no reply comes back. The classic first-day mistake.' }
    }
  ],
  siem: [
    {
      q: { ar: '١٠ failed logons على حساب واحد في دقيقة. إيه التصنيف الأقوى؟', en: 'Ten failed logons on one account in a minute. Strongest classification?' },
      a: [
        { ar: 'ضوضاء، المستخدم نسي الباسورد', en: 'Noise, the user forgot the password' },
        { ar: 'محاولة تخمين كلمة سر — تستاهل تحقيق', en: 'Password guessing — worth investigating' },
        { ar: 'عطل في الشبكة', en: 'A network fault' }
      ],
      correct: 1,
      why: { ar: 'الرقم والتوقيت هو اللي بيفرق. ١٠ في دقيقة مش نسيان، ده نمط.', en: 'The count and the timing decide it. Ten in a minute is a pattern, not a memory slip.' }
    },
    {
      q: { ar: 'التنبيه اللي بيتقفل كـ false positive بيتعمل فيه إيه؟', en: 'What do you do with an alert that closes as a false positive?' },
      a: [
        { ar: 'يتشال من النظام', en: 'Delete it from the system' },
        { ar: 'يتسجل بقراره، ويتراجع في الـ rule بعدين', en: 'Record the decision, and review the rule later' },
        { ar: 'يتصعّد للـ manager', en: 'Escalate it to the manager' }
      ],
      correct: 1,
      why: { ar: 'الـ false positive المتكرر معناه إن الـ rule محتاج ضبط. لو شلته، هتنسى السبب.', en: 'A repeated false positive means the rule needs tuning. Delete it and you lose the reason.' }
    }
  ],
  m365: [
    {
      q: { ar: 'مستخدم جديد محتاج بريد وجهاز. إيه الترتيب الصح؟', en: 'A new user needs mail and a device. What is the right order?' },
      a: [
        { ar: 'أجهّز الجهاز الأول', en: 'Set up the device first' },
        { ar: 'أعمل الحساب والترخيص، وبعدها الجهاز', en: 'Create the account and licence, then the device' },
        { ar: 'أبعتله الباسورد على الإيميل الشخصي', en: 'Send the password to their personal email' }
      ],
      correct: 1,
      why: { ar: 'الجهاز بياخد هويته من الحساب. ولو بعت باسورد على إيميل شخصي، ده ثغرة.', en: 'The device takes its identity from the account. Mailing a password to a personal inbox is a hole.' }
    },
    {
      q: { ar: 'إيه الفرق الأساسي بين Entra ID وAD المحلي؟', en: 'Core difference between Entra ID and on-prem AD?' },
      a: [
        { ar: 'مفيش فرق، نفس الحاجة باسم جديد', en: 'None, same thing, new name' },
        { ar: 'Entra سحابي ومعتمد على بروتوكولات ويب، وAD محلي ومعتمد على الدومين', en: 'Entra is cloud and web-protocol based; AD is on-prem and domain based' },
        { ar: 'Entra للموبايل بس', en: 'Entra is for phones only' }
      ],
      correct: 1,
      why: { ar: 'ده سؤال انترفيو متكرر. الإجابة بتفرق في التصميم، مش في الاسم.', en: 'A recurring interview question. The difference is in the design, not the name.' }
    }
  ],
  docs: [
    {
      q: { ar: 'إيه اللي بيفرق بين تذكرة وتقرير؟', en: 'What separates a ticket from a report?' },
      a: [
        { ar: 'عدد السطور', en: 'The number of lines' },
        { ar: 'خطوة verification: إزاي اتأكدت إن المشكلة اتحلت', en: 'The verification step: how you proved it was fixed' },
        { ar: 'اسم الشركة', en: 'The company name' }
      ],
      correct: 1,
      why: { ar: 'من غير verification، مفيش دليل إنك حلّيت حاجة.', en: 'Without verification there is no proof you fixed anything.' }
    }
  ]
};
