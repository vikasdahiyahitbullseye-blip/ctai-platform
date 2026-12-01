// Starts the Scratch 3 editor inside the Coding Lab page and connects it to the platform (same origin only).
// The parent page sends:  { type: "load", url }  – open a project file (.sb3) from the platform
//                         { type: "save" }       – reply { type: "saved", blob } with the project as an .sb3 file
// The editor sends:       { type: "ready" }, { type: "loaded" }, { type: "load-failed", message }, { type: "changed" }
// Query string: ?player=1 shows only the stage (to run a project without editing it).
(function () {
  "use strict";
  var SRC = "coding-lab";
  function post(msg) { msg.source = SRC; if (window.parent !== window) window.parent.postMessage(msg, location.origin); }

  // scratch-gui bundles its own React and ReactDOM but exports neither; borrow them from its module registry.
  var req;
  (self.webpackChunkGUI = self.webpackChunkGUI || []).push([["coding-lab-bridge"], {}, function (r) { req = r; }]);
  function find(test) { for (var id in req.m) { var s = String(req.m[id]); if (test(s)) return req(id); } return null; }
  var ReactDOM = find(function (s) { return s.indexOf("createPortal") >= 0 && s.indexOf("findDOMNode") >= 0 && s.indexOf("unstable_renderSubtreeIntoContainer") >= 0; });
  var React = find(function (s) { return s.indexOf("PureComponent") >= 0 && s.indexOf("cloneElement") >= 0 && s.indexOf("isValidElement") >= 0 && s.indexOf("createContext") >= 0 && s.indexOf("findDOMNode") < 0; });
  if (!React || !ReactDOM || !React.createElement || !ReactDOM.render) { document.getElementById("wait").textContent = "The editor could not start."; return; }

  var params = new URLSearchParams(location.search);
  var player = params.get("player") === "1";
  var vm = null, loading = false;
  var App = window.GUI.AppStateHOC(window.GUI.default);
  var el = document.getElementById("app");
  window.GUI.setAppElement(el);

  function loadFrom(url) {
    loading = true;
    fetch(url, { credentials: "same-origin" })
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.arrayBuffer(); })
      .then(function (buf) { return vm.loadProject(buf); })
      .then(function () { loading = false; post({ type: "loaded" }); })
      .catch(function (e) { loading = false; post({ type: "load-failed", message: String(e && e.message || e) }); });
  }

  function onVmInit(v) {
    vm = v;
    v.on("PROJECT_CHANGED", function () { if (!loading) post({ type: "changed" }); });
    post({ type: "ready" });
    var src = params.get("src");
    if (src) setTimeout(function () { loadFrom(src); }, 0);
  }

  window.addEventListener("message", function (e) {
    if (e.origin !== location.origin || !e.data || e.data.source !== "coding-lab-host" || !vm) return;
    if (e.data.type === "load") loadFrom(e.data.url);
    if (e.data.type === "save") vm.saveProjectSb3().then(function (blob) { post({ type: "saved", blob: blob, id: e.data.id }); }, function (err) { post({ type: "save-failed", message: String(err), id: e.data.id }); });
  });

  ReactDOM.render(React.createElement(App, {
    isPlayerOnly: player, projectId: "0",
    canEditTitle: false, canSave: false, canShare: false, canCreateNew: false, canCreateCopy: false, canRemix: false,
    showComingSoon: false, backpackVisible: false, enableCommunity: false, hasCloudPermission: false,
    onVmInit: onVmInit,
  }), el);
})();
