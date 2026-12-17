# STS-P5 — STS LABS by Stereotape Syndicate
# Copyright (C) 2026 STS LABS by Stereotape Syndicate
# SPDX-License-Identifier: GPL-3.0-or-later
cmake_minimum_required(VERSION 3.14)
project(STS-P5 VERSION 1.0.0)

if(NOT DEFINED IPLUG2_DIR)
  set(IPLUG2_DIR "${CMAKE_CURRENT_SOURCE_DIR}/external/iPlug2" CACHE PATH "iPlug2 root directory")
endif()

include(${IPLUG2_DIR}/iPlug2.cmake)
find_package(iPlug2 REQUIRED)

iplug_add_plugin(${PROJECT_NAME}
  SOURCES
    STSP5.cpp
    STSP5.h
    dsp/P5Params.h
    dsp/P5Gen.cpp
    dsp/P5Gen.h
    dsp/P5Brain.cpp
    dsp/P5Brain.h
    shared/win/FileDialogs.cpp
    shared/win/FileDialogs.h
    shared/ParamState.h
    resources/resource.h
  UI WEBVIEW
  FORMATS APP VST3 CLAP
)

# the interface (web/, built from ui/ by  node ui/build.mjs) beside each binary: inside the VST3 bundle, "STS-P5-web"
# beside the CLAP and the standalone app
find_program(NODE_EXECUTABLE node)
if(NODE_EXECUTABLE)
  add_custom_target(STS-P5-ui ALL COMMAND "${NODE_EXECUTABLE}" ui/build.mjs WORKING_DIRECTORY "${CMAKE_CURRENT_SOURCE_DIR}" COMMENT "Building the interface (web/)")
  foreach(_t ${PROJECT_NAME}-vst3 ${PROJECT_NAME}-clap ${PROJECT_NAME}-app)
    if(TARGET ${_t})
      add_dependencies(${_t} STS-P5-ui)
    endif()
  endforeach()
elseif(NOT EXISTS "${CMAKE_CURRENT_SOURCE_DIR}/web/index.html")
  message(FATAL_ERROR "web/ is missing and Node.js was not found: install Node.js 18+ (https://nodejs.org) and run  node ui/build.mjs")
endif()
foreach(_t ${PROJECT_NAME}-vst3 ${PROJECT_NAME}-clap ${PROJECT_NAME}-app)
  target_compile_definitions(${_t} PRIVATE "STS_PRODUCT_W=L\"STS-P5\"")
endforeach()
add_custom_command(TARGET ${PROJECT_NAME}-vst3 POST_BUILD
  COMMAND ${CMAKE_COMMAND} -E rm -rf "$<TARGET_FILE_DIR:${PROJECT_NAME}-vst3>/../Resources/web"
  COMMAND ${CMAKE_COMMAND} -E copy_directory "${CMAKE_CURRENT_SOURCE_DIR}/web" "$<TARGET_FILE_DIR:${PROJECT_NAME}-vst3>/../Resources/web")
foreach(_t ${PROJECT_NAME}-clap ${PROJECT_NAME}-app)
  add_custom_command(TARGET ${_t} POST_BUILD
    COMMAND ${CMAKE_COMMAND} -E rm -rf "$<TARGET_FILE_DIR:${_t}>/STS-P5-web"
    COMMAND ${CMAKE_COMMAND} -E copy_directory "${CMAKE_CURRENT_SOURCE_DIR}/web" "$<TARGET_FILE_DIR:${_t}>/STS-P5-web")
endforeach()

# engine-only command line renderer for the tests (no iPlug, no UI)
add_executable(p5-render tools/p5-render.cpp dsp/P5Gen.cpp dsp/P5Gen.h dsp/P5Brain.cpp dsp/P5Brain.h dsp/P5Params.h)
target_include_directories(p5-render PRIVATE "${IPLUG2_DIR}/Dependencies/Extras")
target_compile_features(p5-render PRIVATE cxx_std_17)
target_compile_definitions(p5-render PRIVATE _CRT_SECURE_NO_WARNINGS)
set_target_properties(p5-render PROPERTIES RUNTIME_OUTPUT_DIRECTORY_RELEASE "${CMAKE_BINARY_DIR}/out")
