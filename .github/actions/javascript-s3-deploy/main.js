import * as core from '@actions/core';
import * as github from '@actions/github';
import * as exec from '@actions/exec';
function run(){
core.notice("hello from my custom javascript action")
}

run();
